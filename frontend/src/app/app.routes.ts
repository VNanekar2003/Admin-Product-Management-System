import { Routes } from '@angular/router';
import { AddProductComponent } from './add-product/add-product.component';
import { DisplayProductComponent } from './display-product/display-product.component';

export const routes: Routes = [
  { path: 'add-product', component: AddProductComponent },
  { path: 'display-product', component: DisplayProductComponent },
  { path: '', redirectTo: 'add-product', pathMatch: 'full' }
];
