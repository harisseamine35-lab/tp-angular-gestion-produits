import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../model/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] | undefined;
  keyword: string = '';
  errorMessage: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.errorMessage = '';
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits :', err);
        this.errorMessage = 'Impossible de contacter le backend (http://localhost:8083). Vérifiez qu\'il est démarré.';
      }
    });
  }

  handleDelete(p: Product) {
    let conf = confirm('Voulez-vous vraiment supprimer ' + p.name + ' ?');
    if (conf) {
      this.productService.deleteProduct(p).subscribe({
        next: () => {
          this.getProducts(); // Rechargement de la liste après suppression HTTP
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
          this.errorMessage = 'La suppression a échoué. Réessayez.';
        }
      });
    }
  }

  /** Exercice 2 : clic sur le badge -> PATCH */
  handleToggleSelected(p: Product) {
    this.productService.toggleSelected(p).subscribe({
      next: (updated) => {
        p.selected = updated.selected;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Erreur de mise à jour :', err);
        this.errorMessage = 'La modification du statut a échoué. Réessayez.';
      }
    });
  }

  /** Exercice 3 : filtre dynamique côté client, recalculé à chaque frappe */
  get filteredProducts(): Product[] {
    const kw = this.keyword.trim().toLowerCase();
    if (!this.products) return [];
    if (!kw) return this.products;
    return this.products.filter(p => p.name.toLowerCase().includes(kw));
  }
}
