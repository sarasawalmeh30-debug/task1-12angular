import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProductComponent {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required, Validators.pattern(/\S/)]],
    image: ['', [Validators.required, Validators.pattern(/^https?:\/\/\S+$/i)]],
    isAvailable: true,
    discount: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  protected addProduct(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const ids = this.productService.getProducts().map(product => product.id);
    const product: Product = {
      ...values,
      id: Math.max(0, ...ids) + 1,
      name: values.name.trim(),
      description: values.description.trim(),
      category: values.category.trim(),
    };

    this.productService.addProduct(product);
    void this.router.navigate(['/products']);
  }
}
