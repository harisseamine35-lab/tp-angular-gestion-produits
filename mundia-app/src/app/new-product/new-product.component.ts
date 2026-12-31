import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../model/product.model';

/** Exercice 1 : formulaire d'ajout de produit (Reactive Forms) */
@Component({
  selector: 'app-new-product',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new-product.component.html',
  styleUrl: './new-product.component.css'
})
export class NewProductComponent {
  productForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder,
              private productService: ProductService,
              private router: Router) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(1)]],
      quantity: [1, [Validators.required, Validators.min(1)]],
      selected: [false]
    });
  }

  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const product: Product = this.productForm.value;
    this.productService.saveProduct(product).subscribe({
      next: () => {
        this.router.navigateByUrl('/products');
      },
      error: (err) => {
        console.error('Erreur lors de l\'enregistrement :', err);
        this.errorMessage = 'Erreur lors de l\'enregistrement du produit.';
      }
    });
  }

  isInvalid(field: string): boolean {
    const c = this.productForm.get(field);
    return !!c && c.invalid && (c.dirty || c.touched);
  }
}
