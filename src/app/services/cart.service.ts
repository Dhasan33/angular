import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItemsSignal = signal<CartItem[]>([]);

    // Expose read-only cart items
    readonly cartItems = this.cartItemsSignal.asReadonly();

    // Compute total price of items in cart
    readonly cartTotal = computed(() => {
        return this.cartItemsSignal().reduce((total, item) => total + (item.product.price * item.quantity), 0);
    });

    // Compute total amount of items in cart
    readonly cartCount = computed(() => {
        return this.cartItemsSignal().reduce((count, item) => count + item.quantity, 0);
    });

    constructor() { }

    addToCart(product: Product) {
        this.cartItemsSignal.update(items => {
            const existingItemIndex = items.findIndex(item => item.product.id === product.id);

            if (existingItemIndex >= 0) {
                // If it exists, copy the array, increment quantity, return new state
                const updatedItems = [...items];
                updatedItems[existingItemIndex].quantity += 1;
                return updatedItems;
            } else {
                // Otherwise, add new item
                return [...items, { product, quantity: 1 }];
            }
        });
    }

    removeFromCart(productId: number) {
        this.cartItemsSignal.update(items => items.filter(item => item.product.id !== productId));
    }

    updateQuantity(productId: number, newQuantity: number) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        this.cartItemsSignal.update(items => {
            return items.map(item =>
                item.product.id === productId ? { ...item, quantity: newQuantity } : item
            );
        });
    }
}
