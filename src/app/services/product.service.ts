import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop',description:'this is laptop', price: 500, category: 'Electronics' ,image:'',isAvailable:true,discount:4},
    { id: 2, name: 'Phone',description:'this is Phone', price: 300, category: 'Electronics' ,image:'',isAvailable:false,discount:17},
    { id: 3, name: 'Watch',description:'this is Watch', price: 100, category: 'Accessories' ,image:'',isAvailable:true,discount:2},
    { id: 4, name: 'LCD',description:'this is LCD', price: 20, category: 'Arduino' ,image:'',isAvailable:true,discount:4},
    { id: 5, name: 'Barcode',description:'this is Barcode', price: 200, category: 'Arduino' ,image:'',isAvailable:false,discount:17},
    { id: 6, name: 'Borde',description:'this is Borde', price: 10, category: 'Arduino' ,image:'',isAvailable:true,discount:2},
    { id: 7, name: 'Keypad',description:'this is Keypad', price: 50, category: 'Arduino' ,image:'',isAvailable:true,discount:14},
    { id: 8, name: 'kable',description:'this is kable', price: 30, category: 'Arduino' ,image:'',isAvailable:false,discount:7},
    { id: 9, name: 'Watch smart',description:'this is Watch smart', price: 150, category: 'Accessories' ,image:'',isAvailable:true,discount:2}
  ];

   getProducts() {
        return this.products;
    }
    getProductById(id: number) {
        return this.products.find(p => p.id === id);
    }
    addProduct(product: Product) {
        this.products.push(product);
    }
    updateProduct(id: number, updatedProduct: Product) {
        let index = this.products.findIndex(p => p.id === id);

        if (index !== -1) {
            this.products[index] = updatedProduct;
        }
    }
    deleteProduct(id: number) {
        this.products = this.products.filter(product => product.id !== id);
    }
    getProductObservable() : Observable<Product[]>
    {
        return of(this.products)
    }
    getProductCount(): Observable<number> {
    return of(this.products.length);
}
  getAvailableProductCount(): Observable<number> {
    return of(
        this.products.filter(p => p.isAvailable).length
    );
}
}
