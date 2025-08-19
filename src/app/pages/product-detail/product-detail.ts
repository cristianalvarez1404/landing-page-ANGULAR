import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../services/api';
import { IProduct } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit{

  private _route = inject(ActivatedRoute);
  private _apiService = inject(Api)
  public loading:boolean = true;
  public product?:IProduct;

  ngOnInit(): void {
    this._route.params.subscribe({
      next:(params) => {
        this._apiService.getProduct(params['id']).subscribe({
          next: (data:IProduct) => {
            console.log(data)
            this.product = data;
            this.loading = false;
          },
          error:(error) => {
            console.log(error)
            this.loading = false;
          }
        })
      }
    })
  }

}
