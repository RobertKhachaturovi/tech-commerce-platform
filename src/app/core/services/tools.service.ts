import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthApiService } from '../api/auth-api.service';
import { ProductsApiService, ProductSearchFilters } from '../api/products-api.service';
import { CartApiService } from '../api/cart-api.service';
import { AuxiliaryApiService } from '../api/auxiliary-api.service';
import { ApiBaseService } from '../api/api-base.service';
import { AuthSessionService } from '../auth/auth-session.service';

/**
 * Application facade for legacy call sites. Prefer domain API services in new code.
 */
@Injectable({ providedIn: 'root' })
export class ToolsService {
  constructor(
    private readonly authApi: AuthApiService,
    private readonly productsApi: ProductsApiService,
    private readonly cartApi: CartApiService,
    private readonly auxiliaryApi: AuxiliaryApiService,
    private readonly apiBase: ApiBaseService,
    private readonly authSession: AuthSessionService
  ) {}

  get authState$() {
    return this.authSession.authState$;
  }

  setAuthState(isLoggedIn: boolean): void {
    this.authSession.setAuthState(isLoggedIn);
  }

  signup = (info: Record<string, unknown>) => this.authApi.signup(info);
  signin = (info: Record<string, unknown>) => this.authApi.signin(info);
  getUser = () => this.authApi.getUser();
  getUserById = (id: string) => this.authApi.getUserById(id);
  getAllUsers = () => this.authApi.getAllUsers();
  changePassword = (data: { oldPassword: string; newPassword: string }) =>
    this.authApi.changePassword(data);
  verifyEmail = (data: { email: string }) => this.authApi.verifyEmail(data);
  recoverPassword = (data: { email: string }) =>
    this.authApi.recoverPassword(data);
  updateProfile = (data: Record<string, unknown>) =>
    this.authApi.updateProfile(data);
  deleteAccount = () => this.authApi.deleteAccount();
  signOut = () => this.authApi.signOut();
  refreshToken = () => this.authApi.refreshToken();

  productsAll = (page?: number, pageSize?: number) =>
    this.productsApi.productsAll(page, pageSize);
  getProductsByCategory = (
    categoryId: number,
    page: number,
    pageSize?: number
  ) => this.productsApi.getProductsByCategory(categoryId, page, pageSize);
  getProductsByBrand = (brand: string, page: number, pageSize?: number) =>
    this.productsApi.getProductsByBrand(brand, page, pageSize);
  getProductById = (id: string) => this.productsApi.getProductById(id);
  rateProduct = (
    productId: string,
    rating: number,
    reviewerName: string,
    reviewerLastName: string,
    comment?: string
  ) =>
    this.productsApi.rateProduct(
      productId,
      rating,
      reviewerName,
      reviewerLastName,
      comment
    );
  getProductPriceById = (id: number) => this.productsApi.getProductPriceById(id);
  getAllProductPrices = (page?: number, pageSize?: number) =>
    this.productsApi.getAllProductPrices(page, pageSize);
  searchProductsByPrice = (min: number, max: number) =>
    this.productsApi.searchProductsByPrice(min, max);
  searchProductsByRating = (minRating: number) =>
    this.productsApi.searchProductsByRating(minRating);
  searchProductsByStock = (onlyInStock: boolean) =>
    this.productsApi.searchProductsByStock(onlyInStock);
  searchProductsByDiscount = (onlyDiscounted: boolean) =>
    this.productsApi.searchProductsByDiscount(onlyDiscounted);
  searchProducts = (filters: ProductSearchFilters) =>
    this.productsApi.searchProducts(filters);
  getAllProductsForFiltering = () => this.productsApi.getAllProductsForFiltering();
  getAllProducts = () => this.productsApi.getAllProducts();
  testSearchAPI = () => this.productsApi.testSearchAPI();
  getBrands = () => this.productsApi.getBrands();
  logProductApiUrl = (id: number) => this.productsApi.logProductApiUrl(id);

  addToCart = (productId: string, quantity?: number) =>
    this.cartApi.addToCart(productId, quantity);
  getCart = () => this.cartApi.getCart();
  removeFromCart = (productId: string) => this.cartApi.removeFromCart(productId);
  resetCart = () => this.cartApi.resetCart();
  checkoutCart = () => this.cartApi.checkoutCart();

  getQRCodes = () => this.auxiliaryApi.getQRCodes();
  generateQRCode = (data: Record<string, unknown>) =>
    this.auxiliaryApi.generateQRCode(data, this.apiBase.apiUrl);
  generateQRCodeWithImage = (data: Record<string, unknown>) =>
    this.auxiliaryApi.generateQRCodeWithImage(data);
  getQuotes = () => this.auxiliaryApi.getQuotes();
  addQuote = (quote: Record<string, unknown>) => this.auxiliaryApi.addQuote(quote);
  getRandomQuote = (): Observable<unknown> => this.auxiliaryApi.getRandomQuote();
  getQuoteTypes = () => this.auxiliaryApi.getQuoteTypes();
  updateQuote = (id: string, data: Record<string, unknown>) =>
    this.auxiliaryApi.updateQuote(id, data);
  deleteQuote = (id: string) => this.auxiliaryApi.deleteQuote(id);
  echoJson = (data: Record<string, unknown>) => this.auxiliaryApi.echoJson(data);
  echoHtml = (data: Record<string, unknown>) => this.auxiliaryApi.echoHtml(data);
}