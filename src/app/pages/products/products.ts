import { Component, inject, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { IProduct } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit{

  public productList:IProduct[] = [];
  private _apiService = inject(Api)
  private _router = inject(Router)

  constructor(){}

  ngOnInit(): void {
    this._apiService.getProducts().subscribe({
      next:(data:IProduct[]) => {
        this.productList = data
      },
      error:(error) => {
        console.log(error)
      }
    });
  }

  navigate(id:number):void{
    this._router.navigate(['/products',id])
  }

}
