import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cart.html',
    styleUrl: './cart.css'
})
export class CartComponent {
    constructor(public cartService: CartService) { }

    onQuantityChange(productId: number, newQuantity: number) {
        this.cartService.updateQuantity(productId, newQuantity);
    }

    onRemove(productId: number) {
        this.cartService.removeFromCart(productId);
    }
}
