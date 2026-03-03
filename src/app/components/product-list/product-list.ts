import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './product-list.html',
    styleUrl: './product-list.css'
})
export class ProductListComponent {
    constructor(
        public productService: ProductService,
        private cartService: CartService
    ) { }

    addToCart(product: Product) {
        this.cartService.addToCart(product);
    }
}
