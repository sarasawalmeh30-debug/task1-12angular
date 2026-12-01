import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('returns the current local data after adds, updates, and deletes', async () => {
    const products = [...service.getProducts()];
    expect(products.length).toBeGreaterThanOrEqual(8);

    const id = Math.max(...products.map(product => product.id)) + 1;
    const product: Product = { ...products[0], id, name: 'Test product' };
    expect(service.getProductById(id)).toEqual([]);

    service.addProduct(product);
    expect(await firstValueFrom(service.getProductObservable())).toContainEqual(product);
    expect(await firstValueFrom(service.getProductCount())).toBe(products.length + 1);

    service.updateProduct(id, { ...product, price: 123 });
    expect(service.getProductById(id)).toEqual([{ ...product, price: 123 }]);

    service.deleteProduct(id);
    expect(service.getProductById(id)).toEqual([]);
    expect(await firstValueFrom(service.getProductObservable())).toEqual(products);
  });
});
