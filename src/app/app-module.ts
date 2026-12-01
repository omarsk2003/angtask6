import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './products/products';
import { Productdetails } from './productdetails/productdetails';
import { Addproduct } from './addproduct/addproduct';
import { Home } from './home/home';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [App, Products, Productdetails, Addproduct, Home],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
