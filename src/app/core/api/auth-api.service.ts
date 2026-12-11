import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiBaseService } from './api-base.service';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly api: ApiBaseService
  ) {}

  signup(info: Record<string, unknown>) {
    return this.http.post(`${this.api.apiUrl}/auth/sign_up`, info);
  }

  signin(info: Record<string, unknown>) {
    return this.http.post(`${this.api.apiUrl}/auth/sign_in`, info);
  }

  getUser() {
    return this.http.get(`${this.api.apiUrl}/auth`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  getUserById(id: string) {
    return this.http.get(`${this.api.apiUrl}/auth/id/${id}`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  getAllUsers() {
    return this.http.get(`${this.api.apiUrl}/auth/all`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  changePassword(data: { oldPassword: string; newPassword: string }) {
    return this.http.patch(`${this.api.apiUrl}/auth/change_password`, data, {
      headers: this.api.getAuthHeaders(),
    });
  }

  verifyEmail(data: { email: string }) {
    return this.http.post(`${this.api.apiUrl}/auth/verify_email`, data, {
      headers: this.api.getAuthHeaders(),
    });
  }

  recoverPassword(data: { email: string }) {
    return this.http.post(`${this.api.apiUrl}/auth/recovery`, data);
  }

  updateProfile(data: Record<string, unknown>) {
    return this.http.patch(`${this.api.apiUrl}/auth/update`, data, {
      headers: this.api.getAuthHeaders(),
    });
  }

  deleteAccount() {
    return this.http.delete(`${this.api.apiUrl}/auth/delete`, {
      headers: this.api.getAuthHeaders(),
    });
  }

  signOut() {
    return this.http.post(
      `${this.api.apiUrl}/auth/sign_out`,
      {},
      { headers: this.api.getAuthHeaders() }
    );
  }

  refreshToken() {
    return this.http.post(
      `${this.api.apiUrl}/auth/refresh`,
      {},
      { headers: this.api.getAuthHeaders() }
    );
  }
}