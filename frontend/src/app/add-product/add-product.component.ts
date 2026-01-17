import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule],  
  templateUrl: './add-product.component.html'
})
export class AddProductComponent {

  product: Product = {
    pid: 0,
    pname: '',
    price: 0,
    brand: ''
  };

  constructor(private productService: ProductService) {}

  addProduct() {
    this.productService.addProduct(this.product).subscribe(() => {
      alert('Product added successfully');
      this.product = { pid: 0, pname: '', price: 0, brand: '' };
    });
  }
}
