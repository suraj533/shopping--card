import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CardService } from 'src/app/card.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  getSubtotal = 0;
  deliveryCharge = 50;
  cardItems: any[] = [];
  productItems: any[] = [];
  quantity = 0;
  payloadTotal = []
  constructor(private CardService: CardService, private router: Router) { }

  ngOnInit(): void {
    this.getList();
  }

  getList() {
    this.CardService.getProduct().subscribe(data => {
      this.cardItems = data;
      this.getSubtotal = this.cardItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
      console.log(this.cardItems);
    });
    this.CardService.getProductList().subscribe(data => {
      this.productItems = data;
      console.log(this.productItems);
    });

  }

  removeItem(product: any) {

  }

  addItem(product: any, qty: any) {
    this.getSubtotal = (product.price * qty) + this.deliveryCharge
    let payload = {
      "getSubtotal": this.getSubtotal,
      "productName": product.productName,
      "price": product.price,
      "quantity": qty,
    }
    this.CardService.addProduct(payload).subscribe((res) => {
      alert("Product added to cart")
      this.getList();
    })
  }

  checkout() {
    this.router.navigate(['']);
  }
}
