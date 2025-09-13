import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CardService {
   APIEndPoint = 'http://localhost:3000'
  constructor(private http:HttpClient) { }

  getProduct(){
    return this.http.get<[]>(`${this.APIEndPoint}/card`);
  }
  getProductList(){
    return this.http.get<[]>(`${this.APIEndPoint}/product`);
  }

    addProduct(item: any) {
    return this.http.post<any>(`${this.APIEndPoint}/product`, item);
  }

}
