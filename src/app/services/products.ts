import  { Injectable } from '@angular/core'


export interface Product{

  id:number;
  nombre:string;
  descripcion:string;
  precio:number;
  imagen:string;
}


@Injectable({  providedIn: 'root'
})





export class Products {
  private products:Product[] =  [ {      
      id: 1,  
      nombre: 'ducati-1098.jpg',
      descripcion: 'moderna y economica',
      precio: 3900,
      imagen: '/Imágenes/ducati-1098.jpg',
      
    },
    {
      id: 2,
      nombre: 'moto roja.jpg',
      descripcion: 'veloz y comoda',
      precio: 5400,
      imagen: '/Imágenes/moto roja.jpg',
    },
    {
      id:3,
      nombre:'OIP.jpg',
      descripcion:'liviana y agil',
      precio:4100,
      imagen:'/Imágenes/OIP.jpg',

      
    },
    {
      id:4,
      nombre:'70702-dikemoon.jpg',
      descripcion:'ultimo modelo',
      precio:6900,
      imagen:"/Imágenes/70702-dikemoon.jpg",
    }
  

  ] 
   constructor() { }
  getProducts(): Product[] {
    return this.products;
  }
   
}
