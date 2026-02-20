import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { TryOnModalComponent, TryOnConfig } from '../../components/try-on-modal/try-on-modal.component';

interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    price: number;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    skinTypes: string[];
    undertones: string[];
}

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, TryOnModalComponent],
    templateUrl: './products.component.html',
    styleUrl: './products.component.scss'
})
export class ProductsComponent {
    selectedCategory = '';
    selectedSkinType = '';
    selectedUndertone = '';
    maxPrice = 200;
    sortBy = 'popular';

    filteredProducts = signal<Product[]>([]);

    // Product detail modal
    selectedProduct = signal<Product | null>(null);
    showProductModal = false;

    // Try-on modal
    showTryOnModal = false;
    tryOnConfig: TryOnConfig | null = null;

    private router = inject(Router);

    categories = ['Foundation', 'Lipstick', 'Eye Shadow', 'Blush', 'Skincare', 'Primer', 'Concealer'];
    skinTypes = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'];
    undertones = ['Warm', 'Cool', 'Neutral'];

    products: Product[] = [
        {
            id: 1,
            name: 'Luminous Silk Foundation',
            brand: 'Giorgio Armani',
            category: 'Foundation',
            price: 64.00,
            rating: 5,
            reviews: 2847,
            image: '',
            description: 'Lightweight, buildable coverage with a luminous finish',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            undertones: ['Warm', 'Neutral']
        },
        {
            id: 2,
            name: 'Pro Filt\'r Soft Matte Foundation',
            brand: 'Fenty Beauty',
            category: 'Foundation',
            price: 40.00,
            rating: 4,
            reviews: 5621,
            image: '',
            description: 'Long-wearing, sweat-resistant matte foundation',
            skinTypes: ['Oily', 'Combination'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 3,
            name: 'Ruby Woo Lipstick',
            brand: 'MAC',
            category: 'Lipstick',
            price: 21.00,
            rating: 5,
            reviews: 8934,
            image: '',
            description: 'Iconic matte red lipstick with blue undertones',
            skinTypes: ['All'],
            undertones: ['Cool', 'Neutral']
        },
        {
            id: 4,
            name: 'Pillow Talk Lipstick',
            brand: 'Charlotte Tilbury',
            category: 'Lipstick',
            price: 34.00,
            rating: 5,
            reviews: 12453,
            image: '',
            description: 'Universally flattering nude pink shade',
            skinTypes: ['All'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 5,
            name: 'Modern Renaissance Palette',
            brand: 'Anastasia Beverly Hills',
            category: 'Eye Shadow',
            price: 45.00,
            rating: 5,
            reviews: 7823,
            image: '',
            description: '14 shades of warm-toned neutrals and berries',
            skinTypes: ['All'],
            undertones: ['Warm']
        },
        {
            id: 6,
            name: 'Orgasm Blush',
            brand: 'NARS',
            category: 'Blush',
            price: 30.00,
            rating: 5,
            reviews: 6234,
            image: '',
            description: 'Peachy pink with golden shimmer',
            skinTypes: ['All'],
            undertones: ['Warm', 'Neutral']
        },
        {
            id: 7,
            name: 'Hyaluronic Acid 2% + B5',
            brand: 'The Ordinary',
            category: 'Skincare',
            price: 8.90,
            rating: 4,
            reviews: 15672,
            image: '',
            description: 'Hydrating serum for all skin types',
            skinTypes: ['Dry', 'Normal', 'Combination', 'Oily', 'Sensitive'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 8,
            name: 'Retinol 0.5 in Squalane',
            brand: 'The Ordinary',
            category: 'Skincare',
            price: 5.80,
            rating: 4,
            reviews: 9823,
            image: '',
            description: 'Anti-aging retinol treatment',
            skinTypes: ['Normal', 'Oily'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 9,
            name: 'Photo Finish Primer',
            brand: 'Smashbox',
            category: 'Primer',
            price: 39.00,
            rating: 4,
            reviews: 4521,
            image: '',
            description: 'Smooths skin and extends makeup wear',
            skinTypes: ['All'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 10,
            name: 'Shape Tape Concealer',
            brand: 'Tarte',
            category: 'Concealer',
            price: 30.00,
            rating: 5,
            reviews: 11234,
            image: '',
            description: 'Full coverage concealer',
            skinTypes: ['All'],
            undertones: ['Warm', 'Cool', 'Neutral']
        },
        {
            id: 11,
            name: 'Soft Glam Palette',
            brand: 'Anastasia Beverly Hills',
            category: 'Eye Shadow',
            price: 45.00,
            rating: 5,
            reviews: 5672,
            image: '',
            description: '14 wearable rose-gold neutral shades',
            skinTypes: ['All'],
            undertones: ['Warm', 'Neutral']
        },
        {
            id: 12,
            name: 'Cloud Paint',
            brand: 'Glossier',
            category: 'Blush',
            price: 20.00,
            rating: 4,
            reviews: 8934,
            image: '',
            description: 'Seamless gel-cream blush',
            skinTypes: ['All'],
            undertones: ['Warm', 'Cool']
        }
    ];

    constructor() {
        this.filteredProducts.set([...this.products]);
    }

    filterProducts(): void {
        let result = [...this.products];

        if (this.selectedCategory) {
            result = result.filter(p => p.category === this.selectedCategory);
        }

        if (this.selectedSkinType) {
            result = result.filter(p =>
                p.skinTypes.includes(this.selectedSkinType) || p.skinTypes.includes('All')
            );
        }

        if (this.selectedUndertone) {
            result = result.filter(p => p.undertones.includes(this.selectedUndertone));
        }

        result = result.filter(p => p.price <= this.maxPrice);

        this.filteredProducts.set(result);
        this.sortProducts();
    }

    sortProducts(): void {
        const sorted = [...this.filteredProducts()];

        switch (this.sortBy) {
            case 'price-low':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            default:
                sorted.sort((a, b) => b.reviews - a.reviews);
        }

        this.filteredProducts.set(sorted);
    }

    resetFilters(): void {
        this.selectedCategory = '';
        this.selectedSkinType = '';
        this.selectedUndertone = '';
        this.maxPrice = 200;
        this.sortBy = 'popular';
        this.filteredProducts.set([...this.products]);
    }

    getCategoryIcon(category: string): string {
        const icons: Record<string, string> = {
            'Foundation': 'face_retouching_natural',
            'Lipstick': 'palette',
            'Eye Shadow': 'visibility',
            'Blush': 'favorite',
            'Skincare': 'spa',
            'Primer': 'layers',
            'Concealer': 'brush'
        };
        return icons[category] || 'shopping_bag';
    }

    // View product details
    viewProductDetails(product: Product): void {
        this.selectedProduct.set(product);
        this.showProductModal = true;
    }

    closeProductModal(): void {
        this.showProductModal = false;
        this.selectedProduct.set(null);
    }

    // Try-on functionality
    openTryOn(product: Product): void {
        this.tryOnConfig = {
            productType: product.category,
            productName: product.name,
            productBrand: product.brand,
            productPrice: product.price
        };
        this.showTryOnModal = true;
    }

    closeTryOnModal(): void {
        this.showTryOnModal = false;
        this.tryOnConfig = null;
    }

    onTryOnComplete(result: any): void {
        console.log('Try-on completed:', result);
    }

    // Shopping bag functionality
    addToShoppingBag(product: Product): void {
        // In a real app, this would add to a cart service
        console.log('Added to shopping bag:', product.name);
        // Could show a toast notification
        alert(`${product.name} by ${product.brand} has been added to your shopping bag!`);
    }

    // Navigate to analysis for personalized recommendations
    startAnalysis(): void {
        this.router.navigate(['/analyze']);
    }
}
