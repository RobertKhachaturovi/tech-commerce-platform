import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { ApiBaseService } from './api-base.service';

export interface ProductSearchFilters {
  keywords?: string;
  onlyDiscounted?: boolean;
  minRating?: number;
  onlyInStock?: boolean;
  page?: number;
  pageSize?: number;
  categoryId?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: string;
  sortDirection?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductsApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiBaseService
  ) {}

  productsAll(page = 1, pageSize = 9): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/all?page_index=${page}&page_size=${pageSize}`
    );
  }

  getProductsByCategory(
    categoryId: number,
    page: number,
    pageSize = 9
  ): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/category/${categoryId}?page_index=${page}&page_size=${pageSize}`
    );
  }

  getProductsByBrand(
    brand: string,
    page: number,
    pageSize = 9
  ): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/brand/${brand}?page_index=${page}&page_size=${pageSize}`
    );
  }

  getProductById(id: string): Observable<Record<string, unknown>> {
    return this.http.get<Record<string, unknown>>(
      `${this.api.apiUrl}/shop/products/id/${id}`
    );
  }

  rateProduct(
    productId: string,
    rating: number,
    reviewerName: string,
    reviewerLastName: string,
    comment?: string
  ): Observable<unknown> {
    const body: Record<string, unknown> = {
      id: productId,
      rating,
      reviewerName,
      reviewerLastName,
    };
    if (comment) {
      body['comment'] = comment;
    }
    return this.http.post(`${this.api.apiUrl}/shop/products/rate`, body, {
      headers: this.api.getAuthHeaders(),
    });
  }

  getProductPriceById(id: number): Observable<number> {
    return this.http
      .get<Record<string, unknown>>(`${this.api.apiUrl}/shop/products/id/${id}`)
      .pipe(
        map((product) => {
          const price = product['price'];
          if (typeof price === 'object' && price !== null) {
            const priceObj = price as Record<string, unknown>;
            return (priceObj['value'] ?? priceObj['amount']) as number;
          }
          return price as number;
        })
      );
  }

  getAllProductPrices(page = 1, pageSize = 6): Observable<number[]> {
    return this.http
      .get<{ products: Array<{ price: unknown }> }>(
        `${this.api.apiUrl}/shop/products/all?page_index=${page}&page_size=${pageSize}`
      )
      .pipe(
        map((data) =>
          data.products.map((p) => {
            if (typeof p.price === 'object' && p.price !== null) {
              const priceObj = p.price as Record<string, unknown>;
              return (priceObj['value'] ?? priceObj['amount']) as number;
            }
            return p.price as number;
          })
        )
      );
  }

  searchProductsByPrice(min: number, max: number): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/search?price_min=${min}&price_max=${max}`
    );
  }

  searchProductsByRating(_minRating: number): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/all?page_index=1&page_size=1000`
    );
  }

  searchProductsByStock(_onlyInStock: boolean): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/all?page_index=1&page_size=1000`
    );
  }

  searchProductsByDiscount(_onlyDiscounted: boolean): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/all?page_index=1&page_size=1000`
    );
  }

  searchProducts(filters: ProductSearchFilters): Observable<unknown> {
    let url = `${this.api.apiUrl}/shop/products/search?page_index=${
      filters.page || 1
    }&page_size=${filters.pageSize || 100}`;

    if (filters.keywords) {
      url += `&keywords=${encodeURIComponent(filters.keywords)}`;
    }
    if (filters.categoryId) {
      url += `&category_id=${filters.categoryId}`;
    }
    if (filters.brand) {
      url += `&brand=${encodeURIComponent(filters.brand)}`;
    }
    if (filters.minRating) {
      url += `&rating=${filters.minRating}`;
    }
    if (filters.priceMin) {
      url += `&price_min=${filters.priceMin}`;
    }
    if (filters.priceMax) {
      url += `&price_max=${filters.priceMax}`;
    }
    if (filters.sortBy) {
      url +=
        filters.sortBy === 'price'
          ? '&sort_by=price.current'
          : `&sort_by=${filters.sortBy}`;
    }
    if (filters.sortDirection) {
      url += `&sort_direction=${filters.sortDirection}`;
    }

    console.log('Search API URL:', url);
    return this.http.get(url);
  }

  getAllProductsForFiltering(): Observable<unknown> {
    return this.http.get(
      `${this.api.apiUrl}/shop/products/all?page_index=1&page_size=10000`
    );
  }

  getAllProducts(): Observable<unknown> {
    return this.http
      .get<{
        products: unknown[];
        total: number;
        limit: number;
      }>(`${this.api.apiUrl}/shop/products/all?page_index=1&page_size=100`)
      .pipe(
        switchMap((firstPage) => {
          const totalPages = Math.ceil(firstPage.total / firstPage.limit);
          const allProducts = [...firstPage.products];

          if (totalPages <= 1) {
            return of({ products: allProducts, total: firstPage.total });
          }

          const remainingPages = [];
          for (let page = 2; page <= totalPages; page++) {
            remainingPages.push(
              this.http.get<{ products: unknown[] }>(
                `${this.api.apiUrl}/shop/products/all?page_index=${page}&page_size=100`
              )
            );
          }

          return forkJoin(remainingPages).pipe(
            map((pages) => {
              pages.forEach((page) => {
                allProducts.push(...page.products);
              });
              return { products: allProducts, total: firstPage.total };
            })
          );
        })
      );
  }

  testSearchAPI(): Observable<unknown> {
    const testUrl = `${this.api.apiUrl}/shop/products/search?page_index=1&page_size=5&keywords=laptop&category_id=1&brand=asus&rating=3&price_min=100&price_max=400&sort_by=price.current&sort_direction=asc`;
    console.log('Testing API with URL:', testUrl);
    return this.http.get(testUrl);
  }

  getBrands(): Observable<string[]> {
    return this.http.get<string[]>(
      `${this.api.apiUrl}/shop/products/brands`
    );
  }

  logProductApiUrl(id: number): string {
    const url = `${this.api.apiUrl}/shop/products/id/${id}`;
    console.log('Calling API with productId:', id);
    console.log('API URL:', url);
    return url;
  }
}