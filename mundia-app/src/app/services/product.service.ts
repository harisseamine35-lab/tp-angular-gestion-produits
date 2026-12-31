import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model';

/**
 * Étape 6 : le service communique avec le backend Spring Boot (port 8083)
 * via HttpClient et renvoie des Observables RxJS.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private host: string = 'http://localhost:8083';

  constructor(private http: HttpClient) {}

  public getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.host}/products`);
  }

  public deleteProduct(p: Product): Observable<void> {
    return this.http.delete<void>(`${this.host}/products/${p.id}`);
  }

  /** Exercice 1 : création d'un produit (POST) */
  public saveProduct(p: Product): Observable<Product> {
    return this.http.post<Product>(`${this.host}/products`, p);
  }

  /** Exercice 2 : basculement de l'état 'selected' (PATCH) */
  public toggleSelected(p: Product): Observable<Product> {
    return this.http.patch<Product>(`${this.host}/products/${p.id}`, { selected: !p.selected });
  }
}
