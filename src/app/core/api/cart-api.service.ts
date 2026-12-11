import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiBaseService } from './api-base.service';

@Injectable({ providedIn: 'root' })
export class CartApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiBaseService
  ) {}

  addToCart(productId: string, quantity = 1): Observable<unknown> {
    return this.http
      .post(
        `${this.api.apiUrl}/shop/cart/product`,
        { id: productId, quantity },
        { headers: this.api.getAuthHeaders() }
      )
      .pipe(
        catchError((err: { error?: { errorKeys?: string[] } }) => {
          if (err?.error?.errorKeys?.includes('errors.user_already_has_cart')) {
            return this.http.patch(
              `${this.api.apiUrl}/shop/cart/product`,
              { id: productId, quantity },
              { headers: this.api.getAuthHeaders() }
            );
          }
          throw err;
        })
      );
  }

  getCart(): Observable<unknown> {
    return this.http.get(`${this.api.apiUrl}/shop/cart`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  removeFromCart(productId: string): Observable<unknown> {
    return this.http.request('delete', `${this.api.apiUrl}/shop/cart/product`, {
      headers: this.api.getAuthHeaders(),
      body: { id: productId },
    });
  }

  resetCart(): Observable<unknown> {
    return this.http.delete(`${this.api.apiUrl}/shop/cart`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  checkoutCart(): Observable<unknown> {
    return this.http.post(
      `${this.api.apiUrl}/shop/cart/checkout`,
      {},
      { headers: this.api.getAuthHeaders() }
    );
  }
}