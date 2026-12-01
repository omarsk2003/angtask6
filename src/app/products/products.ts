import { Component,inject } from '@angular/core';
import { Product,IProduct } from '../services/product';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {


  productService = inject(Product);

  products:IProduct[] = []

    ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.productService.getProductsObservable()
      .subscribe(data => {
        this.products = data;
      });

  }


    deleteProduct(id: number): void {

    this.productService.deleteProduct(id);

    this.loadProducts();

  }

}
