import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Productdetails } from './productdetails/productdetails';
import { Addproduct } from './addproduct/addproduct';
const routes: Routes = [
  
  { path: '', component: Home },

  { path: 'products', component: Products },

  { path: 'productdetails/:id', component: Productdetails },

  { path: 'addproduct', component: Addproduct }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
