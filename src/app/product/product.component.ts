import { Component, ChangeDetectionStrategy, Input } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush   // ✅ Enable OnPush
})
export class ProductComponent {
  @Input() product!: { id: number; name: string; price: number };

  // Immutable update method
  updateName(newName: string) {
    this.product = { ...this.product, name: newName };
  }
}
