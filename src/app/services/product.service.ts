import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    // Using a signal for our hardcoded list of products, simulating a database return
    private productsSignal = signal<Product[]>([
        {
            id: 1,
            name: 'Wireless Headphones',
            price: 99.99,
            description: 'High-quality noise-canceling wireless headphones.',
            imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'
        },
        {
            id: 2,
            name: 'Mechanical Keyboard',
            price: 129.50,
            description: 'RGB mechanical keyboard with tactile switches.',
            imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80'
        },
        {
            id: 3,
            name: 'Gaming Mouse',
            price: 59.99,
            description: 'Ergonomic gaming mouse with customizable buttons.',
            imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479ec?w=500&q=80'
        },
        {
            id: 4,
            name: 'Smartphone Stand',
            price: 15.00,
            description: 'Adjustable aluminum smartphone and tablet stand.',
            imageUrl: 'https://images.unsplash.com/photo-1586520337346-6081467d3071?w=500&q=80'
        },
        {
            id: 5,
            name: 'USB-C Hub',
            price: 45.00,
            description: '7-in-1 USB-C Hub with 4K HDMI, USB 3.0, and PD.',
            imageUrl: 'https://images.unsplash.com/photo-1616421060065-f483a99e075c?w=500&q=80'
        },
        {
            id: 6,
            name: 'Portable SSD 1TB',
            price: 110.00,
            description: 'Fast and compact 1TB portable solid state drive.',
            imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=500&q=80'
        }
    ]);

    // Read-only signal exposed to components
    readonly products = this.productsSignal.asReadonly();

    // Search query state
    private searchTermSignal = signal<string>('');

    // Computed signal that filters products based on the search term
    readonly filteredProducts = computed(() => {
        const term = this.searchTermSignal().toLowerCase();
        if (!term) return this.products();
        return this.products().filter(p => p.name.toLowerCase().includes(term));
    });

    constructor() { }

    // Function to update search term
    setSearchTerm(term: string) {
        this.searchTermSignal.set(term);
    }
}
