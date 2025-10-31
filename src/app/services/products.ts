import { Injectable } from '@angular/core';
import { productos } from '../pages/products/products';



export interface Products{
  id:number;
  nombre:string;
  descripcion:string;
  precio:number;
  imagen:string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
 constructor() { }
  private products:Products[] = [
    {
      id: 1,
      nombre: 'chopera 250',
      descripcion: 'moderna y economica',
      precio: 3900,
      imagen: 'chopera.jpg',
      
    }
  

  ] ;
  getProducts(): Products[] {
    return this.products;
  }
   
}
