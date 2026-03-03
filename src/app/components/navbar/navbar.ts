import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  searchTerm: string = '';

  constructor(
    private productService: ProductService,
    public cartService: CartService
  ) { }

  onSearchChange() {
    this.productService.setSearchTerm(this.searchTerm);
  }

  // Event to tell parent to toggle cart view
  @Output() toggleCartEvent = new EventEmitter<void>();

  onToggleCart() {
    this.toggleCartEvent.emit();
  }
}
