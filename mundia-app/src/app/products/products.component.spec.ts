import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { provideRouter } from '@angular/router';
import { ProductsComponent } from './products.component';
import { ProductService } from '../services/product.service';
import { Product } from '../model/product.model';

describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;
  let serviceSpy: jasmine.SpyObj<ProductService>;

  const sample: Product[] = [
    { id: 1, name: 'Ordinateur Portable', price: 1300, quantity: 5, selected: true },
    { id: 2, name: 'Imprimante Multifonction', price: 300, quantity: 5, selected: false },
    { id: 3, name: 'Smartphone 5G', price: 800, quantity: 5, selected: true }
  ];

  beforeEach(async () => {
    serviceSpy = jasmine.createSpyObj<ProductService>('ProductService', [
      'getAllProducts', 'deleteProduct', 'toggleSelected'
    ]);
    serviceSpy.getAllProducts.and.returnValue(of(sample));

    await TestBed.configureTestingModule({
      imports: [ProductsComponent],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: serviceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('doit être créé', () => {
    expect(component).toBeTruthy();
  });

  it('charge les produits au démarrage (ngOnInit)', () => {
    expect(serviceSpy.getAllProducts).toHaveBeenCalled();
    expect(component.products?.length).toBe(3);
  });

  it('affiche une ligne par produit', () => {
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
  });

  it('affiche un message d\'erreur si le backend est injoignable', () => {
    serviceSpy.getAllProducts.and.returnValue(throwError(() => new Error('down')));
    spyOn(console, 'error');
    component.getProducts();
    fixture.detectChanges();
    expect(component.errorMessage).toContain('backend');
  });

  it('filtre les produits selon le mot-clé (exercice 3)', () => {
    component.keyword = 'smart';
    expect(component.filteredProducts.length).toBe(1);
    expect(component.filteredProducts[0].name).toBe('Smartphone 5G');
  });

  it('le filtre est insensible à la casse et aux espaces', () => {
    component.keyword = '  IMPRIM ';
    expect(component.filteredProducts.map(p => p.id)).toEqual([2]);
  });

  it('retourne tous les produits si le mot-clé est vide', () => {
    component.keyword = '   ';
    expect(component.filteredProducts.length).toBe(3);
  });

  it('supprime après confirmation puis recharge la liste', () => {
    serviceSpy.deleteProduct.and.returnValue(of(undefined));
    spyOn(window, 'confirm').and.returnValue(true);

    component.handleDelete(sample[1]);

    expect(serviceSpy.deleteProduct).toHaveBeenCalledWith(sample[1]);
    expect(serviceSpy.getAllProducts).toHaveBeenCalledTimes(2);
  });

  it('ne supprime pas si l\'utilisateur annule', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.handleDelete(sample[0]);
    expect(serviceSpy.deleteProduct).not.toHaveBeenCalled();
  });

  it('bascule l\'état selected via PATCH (exercice 2)', () => {
    const updated = { ...sample[1], selected: true };
    serviceSpy.toggleSelected.and.returnValue(of(updated));

    component.handleToggleSelected(sample[1]);

    expect(serviceSpy.toggleSelected).toHaveBeenCalledWith(sample[1]);
    expect(sample[1].selected).toBeTrue();
  });
});
