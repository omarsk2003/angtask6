import { Component,inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product,IProduct } from '../services/product';
@Component({
  selector: 'app-addproduct',
  standalone: false,
  styleUrl: './addproduct.css',
  templateUrl: './addproduct.html',
})
export class Addproduct {

  productService = inject(Product);

  router = inject(Router);

  name: string = '';

  description: string = '';

  price: number = 0;

  category: string = '';

  image: string = '';

  isAvailable: boolean = true;

  discount: number = 0;

  addProduct(): void {

    const product: IProduct = {

      id: Math.max(0, ...this.productService.getProducts().map((p: IProduct) => p.id)) + 1,

      name: this.name,

      description: this.description,

      price: this.price,

      category: this.category,

      imageurl: this.image,

      isAvailable: this.isAvailable,

      discount: this.discount

    };

    this.productService.addProduct(product);

    this.router.navigate(['/products']);

  }

}
