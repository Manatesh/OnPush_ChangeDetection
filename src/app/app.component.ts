import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'My Store';

  product = { id: 1, name: 'Laptop', price: 1200 };

  // Immutable update to trigger OnPush in ProductComponent
  increasePrice() {
    this.product = { ...this.product, price: this.product.price + 100 };
  }
}
