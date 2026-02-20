import { Injectable } from '@angular/core';

/**
 * Image Placeholder Service
 * 
 * Provides placeholder images from free sources like Unsplash and Pexels
 * for fashion items, products, and style-related content.
 * 
 * Usage:
 * - Unsplash Source: https://source.unsplash.com/{width}x{height}/?{keywords}
 * - Pexels: Direct URLs to specific images (more reliable for production)
 * 
 * Note: For production, consider using the actual Unsplash/Pexels APIs
 * with proper API keys for more reliable image delivery.
 */
@Injectable({
    providedIn: 'root'
})
export class ImagePlaceholderService {

    // Unsplash Source API - free, no API key required
    // Format: https://source.unsplash.com/{width}x{height}/?{search-term}
    private readonly unsplashBaseUrl = 'https://source.unsplash.com';

    // Pexels API - free images (direct URLs for reliability)
    private readonly pexelsBaseUrl = 'https://images.pexels.com/photos';

    // Pre-defined fashion image collections by category
    // These are curated Pexels image IDs for consistent, high-quality fashion images
    private readonly fashionImages = {
        clothing: {
            casual: [
                { id: '996336', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/996336/pexels-photo-996336.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '1043474', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '1536619', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '2065198', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2065198/pexels-photo-2065198.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '2529148', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400' }
            ],
            formal: [
                { id: '1040499', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1040499/pexels-photo-1040499.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '1183266', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '1516620', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1516620/pexels-photo-1516620.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '3756165', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=400' }
            ],
            evening: [
                { id: '1479396', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1479396/pexels-photo-1479396.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '1921576', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1921576/pexels-photo-1921576.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '2917630', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2917630/pexels-photo-2917630.jpeg?auto=compress&cs=tinysrgb&w=400' }
            ],
            business: [
                { id: '1181397', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1181397/pexels-photo-1181397.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '3756012', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3756012/pexels-photo-3756012.jpeg?auto=compress&cs=tinysrgb&w=400' },
                { id: '5710227', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/5710227/pexels-photo-5710227.jpeg?auto=compress&cs=tinysrgb&w=400' }
            ]
        },
        accessories: [
            { id: '1152078', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1152078/pexels-photo-1152078.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2735970', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2869744', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2869744/pexels-photo-2869744.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '3260076', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3260076/pexels-photo-3260076.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '1152077', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        footwear: [
            { id: '1464625', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2423813', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2423813/pexels-photo-2423813.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2529147', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '3220690', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3220690/pexels-photo-3220690.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '1598505', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        jewelry: [
            { id: '1191531', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2735970', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2869744', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2869744/pexels-photo-2869744.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '691046', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2735959', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2735959/pexels-photo-2735959.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ]
    };

    // Product-specific images for different product types
    private readonly productImages = {
        dress: [
            { id: '1536619', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '1479396', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1479396/pexels-photo-1479396.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2917630', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2917630/pexels-photo-2917630.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        top: [
            { id: '996336', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/996336/pexels-photo-996336.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '1043474', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2065198', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2065198/pexels-photo-2065198.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        pants: [
            { id: '1598505', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '3220690', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3220690/pexels-photo-3220690.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        shoes: [
            { id: '1464625', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2423813', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2423813/pexels-photo-2423813.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2529147', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        bag: [
            { id: '1152078', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1152078/pexels-photo-1152078.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '3260076', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/3260076/pexels-photo-3260076.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        watch: [
            { id: '2735970', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2869744', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2869744/pexels-photo-2869744.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        necklace: [
            { id: '1191531', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '691046', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ],
        earrings: [
            { id: '2735959', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2735959/pexels-photo-2735959.jpeg?auto=compress&cs=tinysrgb&w=400' },
            { id: '2869744', photographer: 'cottonbro studio', url: 'https://images.pexels.com/photos/2869744/pexels-photo-2869744.jpeg?auto=compress&cs=tinysrgb&w=400' }
        ]
    };

    // Default fallback images
    private readonly defaultImages = {
        clothing: 'https://images.pexels.com/photos/996336/pexels-photo-996336.jpeg?auto=compress&cs=tinysrgb&w=400',
        accessories: 'https://images.pexels.com/photos/1152078/pexels-photo-1152078.jpeg?auto=compress&cs=tinysrgb&w=400',
        footwear: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=400',
        jewelry: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=400',
        fashion: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400'
    };

    constructor() { }

    /**
     * Get a random fashion image by category
     * @param category - Fashion category (clothing, accessories, footwear, jewelry)
     * @param style - Optional style for clothing (casual, formal, evening, business)
     * @returns Image URL string
     */
    getFashionImage(category: string, style?: string): string {
        const cat = category.toLowerCase() as keyof typeof this.fashionImages;

        if (cat === 'clothing' && style) {
            const styleKey = style.toLowerCase() as keyof typeof this.fashionImages.clothing;
            const images = this.fashionImages.clothing[styleKey];
            if (images && images.length > 0) {
                return images[Math.floor(Math.random() * images.length)].url;
            }
        }

        // For non-clothing categories or clothing without specific style
        const categoryImages = this.fashionImages[cat as keyof typeof this.fashionImages];
        if (Array.isArray(categoryImages) && categoryImages.length > 0) {
            return categoryImages[Math.floor(Math.random() * categoryImages.length)].url;
        }

        // Fallback to default
        return this.defaultImages[cat as keyof typeof this.defaultImages] || this.defaultImages.fashion;
    }

    /**
     * Get a product image by product type
     * @param productType - Type of product (dress, top, pants, shoes, bag, watch, necklace, earrings)
     * @param index - Optional specific index (for consistent images)
     * @returns Image URL string
     */
    getProductImage(productType: string, index?: number): string {
        const type = productType.toLowerCase() as keyof typeof this.productImages;
        const images = this.productImages[type];

        if (images && images.length > 0) {
            if (index !== undefined) {
                return images[index % images.length].url;
            }
            return images[Math.floor(Math.random() * images.length)].url;
        }

        return this.defaultImages.fashion;
    }

    /**
     * Get a random image from Unsplash based on keywords
     * Note: Unsplash Source API is deprecated but still works
     * @param keywords - Search keywords
     * @param width - Image width (default 400)
     * @param height - Image height (default 600)
     * @returns Unsplash Source URL
     */
    getUnsplashImage(keywords: string, width: number = 400, height: number = 600): string {
        const searchTerms = keywords.split(',').map(k => k.trim()).join(',');
        return `${this.unsplashBaseUrl}/${width}x${height}/?${searchTerms}`;
    }

    /**
     * Get a curated collection of fashion images for a category
     * @param category - Fashion category
     * @param count - Number of images to return
     * @returns Array of image URLs
     */
    getFashionImageCollection(category: string, count: number = 5): string[] {
        const images: string[] = [];
        for (let i = 0; i < count; i++) {
            images.push(this.getFashionImage(category));
        }
        return images;
    }

    /**
     * Get product image with fallback
     * @param product - Product object with optional imageUrl
     * @param category - Product category for fallback
     * @returns Image URL string
     */
    getProductImageWithFallback(product: { imageUrl?: string }, category: string): string {
        if (product.imageUrl) {
            return product.imageUrl;
        }
        return this.getFashionImage(category);
    }

    /**
     * Generate a deterministic image URL based on product ID
     * This ensures the same product always gets the same image
     * @param productId - Product ID
     * @param category - Product category
     * @returns Image URL string
     */
    getDeterministicProductImage(productId: string, category: string): string {
        // Create a simple hash from the product ID
        const hash = productId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

        const cat = category.toLowerCase() as keyof typeof this.fashionImages;
        const categoryImages = this.fashionImages[cat as keyof typeof this.fashionImages];

        if (Array.isArray(categoryImages) && categoryImages.length > 0) {
            return categoryImages[hash % categoryImages.length].url;
        }

        return this.defaultImages[cat as keyof typeof this.defaultImages] || this.defaultImages.fashion;
    }

    /**
     * Get all available categories
     * @returns Array of category names
     */
    getAvailableCategories(): string[] {
        return Object.keys(this.fashionImages);
    }

    /**
     * Get placeholder image data for a product
     * Useful for generating mock product data
     */
    getPlaceholderProductImage(category: string, productIndex: number): { url: string; photographer: string } {
        const cat = category.toLowerCase() as keyof typeof this.fashionImages;
        const categoryImages = this.fashionImages[cat as keyof typeof this.fashionImages];

        if (Array.isArray(categoryImages) && categoryImages.length > 0) {
            const image = categoryImages[productIndex % categoryImages.length];
            return { url: image.url, photographer: image.photographer };
        }

        return { url: this.defaultImages.fashion, photographer: 'Pexels' };
    }
}
