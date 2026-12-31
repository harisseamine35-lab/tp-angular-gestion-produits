import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { NewProductComponent } from './new-product.component';
import { ProductService } from '../services/product.service';

describe('NewProductComponent', () => {
  let component: NewProductComponent;
  let fixture: ComponentFixture<NewProductComponent>;
  let serviceSpy: jasmine.SpyObj<ProductService>;
  let router: Router;

  beforeEach(async () => {
    serviceSpy = jasmine.createSpyObj<ProductService>('ProductService', ['saveProduct']);

    await TestBed.configureTestingModule({
      imports: [NewProductComponent],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: serviceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NewProductComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    spyOn(router, 'navigateByUrl').and.returnValue(Promise.resolve(true));
    fixture.detectChanges();
  });

  it('doit être créé', () => {
    expect(component).toBeTruthy();
  });

  it('le formulaire est invalide si le nom est vide', () => {
    component.productForm.patchValue({ name: '', price: 10 });
    expect(component.productForm.invalid).toBeTrue();
  });

  it('le nom doit faire au moins 3 caractères', () => {
    component.productForm.patchValue({ name: 'AB', price: 10 });
    expect(component.productForm.get('name')?.hasError('minlength')).toBeTrue();
  });

  it('le prix doit être supérieur à 0', () => {
    component.productForm.patchValue({ name: 'Clavier', price: 0 });
    expect(component.productForm.get('price')?.hasError('min')).toBeTrue();
  });

  it('ne sauvegarde pas si le formulaire est invalide', () => {
    component.productForm.patchValue({ name: '', price: 0 });
    component.saveProduct();
    expect(serviceSpy.saveProduct).not.toHaveBeenCalled();
  });

  it('sauvegarde puis redirige vers /products si valide', () => {
    serviceSpy.saveProduct.and.returnValue(of({ id: 4, name: 'Clavier', price: 50, quantity: 1, selected: false }));
    component.productForm.patchValue({ name: 'Clavier', price: 50, quantity: 1, selected: false });

    component.saveProduct();

    expect(serviceSpy.saveProduct).toHaveBeenCalledWith({
      name: 'Clavier', price: 50, quantity: 1, selected: false
    });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/products');
  });

  it('affiche une erreur si l\'enregistrement échoue', () => {
    serviceSpy.saveProduct.and.returnValue(throwError(() => new Error('boom')));
    spyOn(console, 'error');
    component.productForm.patchValue({ name: 'Clavier', price: 50 });

    component.saveProduct();

    expect(component.errorMessage).toContain('Erreur');
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });
});
