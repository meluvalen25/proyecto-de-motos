import { Component } from '@angular/core';
import { ProductsService } from '../../services/products';
import { Products } from '../../services/products';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class productos{
 productos : Products[] | undefined
 constructor(private ProductService:ProductsService){
  this.productos = this.ProductService.getProducts();
  }
  

 }

