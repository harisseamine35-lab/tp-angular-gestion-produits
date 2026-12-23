import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { Product } from '../model/product.model';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;
  const host = 'http://localhost:8083';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('doit être créé', () => {
    expect(service).toBeTruthy();
  });

  it('getAllProducts() appelle GET /products', () => {
    const mock: Product[] = [
      { id: 1, name: 'Ordinateur Portable', price: 1300, quantity: 5, selected: true }
    ];

    service.getAllProducts().subscribe(data => {
      expect(data.length).toBe(1);
      expect(data[0].name).toBe('Ordinateur Portable');
    });

    const req = httpMock.expectOne(`${host}/products`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('deleteProduct() appelle DELETE /products/{id}', () => {
    service.deleteProduct({ id: 2, name: 'Imprimante', price: 300, quantity: 5, selected: false })
      .subscribe();

    const req = httpMock.expectOne(`${host}/products/2`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('saveProduct() appelle POST /products avec le corps', () => {
    const newP: Product = { name: 'Clavier', price: 50, quantity: 5, selected: false };

    service.saveProduct(newP).subscribe();

    const req = httpMock.expectOne(`${host}/products`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newP);
    req.flush({ id: 4, ...newP });
  });

  it('toggleSelected() envoie PATCH avec l\'état inversé', () => {
    service.toggleSelected({ id: 1, name: 'Ordinateur Portable', price: 1300, quantity: 5, selected: true })
      .subscribe();

    const req = httpMock.expectOne(`${host}/products/1`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ selected: false });
    req.flush({});
  });
});
