import { ProductPayload, ProductResponse } from './product.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductPayload, ProductResponse } from './product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private base = 'https://dummyjson.com/products';

  list(q: string, limit: number, skip: number): Observable<ProductResponse> {
    let params = new HttpParams().set('limit', limit).set('skip', skip);
    if (q.trim()) {
      params = params.set('q', q.trim());
      return this.http.get<ProductResponse>(`${this.base}/search`, { params });
    }
    return this.http.get<ProductResponse>(this.base, { params });
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }
  create(body: ProductPayload): Observable<Product> {
    this.http.post<Product>(`${this.base}/add`, body);
  }
  update(id: number, body: Partial<ProductPayload>): Observable<Product> {
    return this.http.put<Product>(`${this.base}/${id}`, body);
  }
  delete(id: number): Observable<Product> {
    return this.http.delete<Product>(`${this.base}/${id}`);
  }
}
