import { TestBed } from '@angular/core/testing';


import { productos } from '../pages/products/products';
import { ProductsService } from './products';

describe('ProductService', () => {
  let service: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
   service = TestBed.inject(ProductsService);
  });

  it('should be created', () => {
    expect(productos).toBeTruthy();
  });
  it('should return products list',() =>
  {
    const Products =
    service.getProducts();

    expect(Products.length).toBeGreaterThan(
    0);
      });

});
