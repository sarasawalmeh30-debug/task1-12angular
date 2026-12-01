import { Component, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private readonly productService = inject(ProductService);
  productCount = 0;
  availableProductCount = 0;
  featuredProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductObservable().subscribe(products => {
      this.featuredProducts = products.slice(0, 3);
    });
    this.productService.getProductCount().subscribe(count => {
      this.productCount = count;
    });
    this.productService.getAvailableProductCount().subscribe(count => {
      this.availableProductCount = count;
    });
  }
}
