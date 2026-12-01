import { Component,inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct, Product } from '../services/product';
@Component({
  selector: 'app-productdetails',
  standalone: false,
  styleUrl: './productdetails.css',
  templateUrl: './productdetails.html',
})
export class Productdetails {

  route = inject(ActivatedRoute);

  productService = inject(Product)

  product?: IProduct;


  ngOnInit()
  {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    this.product = this.productService.getProductById(id);

  }




}
