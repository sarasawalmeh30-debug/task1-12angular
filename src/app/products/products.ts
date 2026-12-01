import { Component, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
   productService = inject(ProductService);
   products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

   loadProducts(): void {
    this.productService.getProductObservable().subscribe(products => {
      this.products = products;
    });
  }

   deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }
}
