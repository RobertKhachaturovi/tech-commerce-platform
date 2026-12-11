import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuxiliaryApiService {
  constructor(private readonly http: HttpClient) {}

  getQRCodes() {
    return this.http.get('/qrcode');
  }

  generateQRCode(data: Record<string, unknown>, apiUrl: string) {
    return this.http.post(`${apiUrl}/qrcode/generate`, data, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
    });
  }

  generateQRCodeWithImage(data: Record<string, unknown>) {
    return this.http.post('/qrcode/generate_with_image', data);
  }

  getQuotes() {
    return this.http.get('/quote');
  }

  addQuote(quote: Record<string, unknown>) {
    return this.http.post('/quote', quote);
  }

  getRandomQuote() {
    return this.http.get('/quote/random');
  }

  getQuoteTypes() {
    return this.http.get('/quote/types');
  }

  updateQuote(id: string, data: Record<string, unknown>) {
    return this.http.patch(`/quote/id/${id}`, data);
  }

  deleteQuote(id: string) {
    return this.http.delete(`/quote/id/${id}`);
  }

  echoJson(data: Record<string, unknown>) {
    return this.http.post('/echo/json', data);
  }

  echoHtml(data: Record<string, unknown>) {
    return this.http.post('/echo/html', data, { responseType: 'text' });
  }
}