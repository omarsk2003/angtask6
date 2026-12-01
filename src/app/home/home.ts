import { Component,inject,OnInit } from '@angular/core';
import { IProduct, Product } from '../services/product';
import{Products} from '../products/products';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  productService = inject(Product);

  products: IProduct[] = [];

  totalProducts: number = 0;

  availableProducts: number = 0;

  ngOnInit(): void {

    this.products = this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount()
      .subscribe(data => {

        this.totalProducts = data.totalProducts;

        this.availableProducts = data.availableProducts;

      });

  }


}
