// Deep Link Service for redirecting users to external apps and websites

import { Injectable, inject } from '@angular/core';
import { STORE_DEEP_LINKS } from '../models/beauty.model';

export interface DeepLinkResult {
    success: boolean;
    openedUrl?: string;
    fallbackUrl?: string;
    message?: string;
}

@Injectable({
    providedIn: 'root'
})
export class DeepLinkService {

    /**
     * Open a product link in the native app if available, or web fallback
     */
    openProductLink(storeName: string, productUrl: string): DeepLinkResult {
        const storeConfig = STORE_DEEP_LINKS[storeName];

        if (!storeConfig) {
            // No deep link config, open web URL
            return this.openUrl(productUrl);
        }

        const appLink = storeConfig.appLink + productUrl;
        const result = this.tryOpenLink(appLink, productUrl);

        return {
            success: result,
            openedUrl: appLink,
            fallbackUrl: productUrl,
            message: result ? `Opening in ${storeName} app...` : `Opening ${storeName} in browser...`
        };
    }

    /**
     * Open a store's main page/app
     */
    openStore(storeName: string): DeepLinkResult {
        const storeConfig = STORE_DEEP_LINKS[storeName];

        if (!storeConfig) {
            return { success: false, message: `Store ${storeName} not found` };
        }

        const result = this.tryOpenLink(storeConfig.appLink, storeConfig.webUrl);

        return {
            success: result,
            openedUrl: storeConfig.appLink,
            fallbackUrl: storeConfig.webUrl,
            message: result ? `Opening ${storeName} app...` : `Opening ${storeName} website...`
        };
    }

    /**
     * Open a specific URL
     */
    openUrl(url: string): DeepLinkResult {
        const success = this.tryOpenLink(url);
        return {
            success,
            openedUrl: url,
            message: success ? 'Opening link...' : 'Could not open link'
        };
    }

    /**
     * Open YouCam app for advanced editing
     */
    openYouCam(): DeepLinkResult {
        const storeConfig = STORE_DEEP_LINKS['YouCam'];
        const result = this.tryOpenLink(storeConfig.appLink, storeConfig.webUrl);

        return {
            success: result,
            openedUrl: storeConfig.appLink,
            fallbackUrl: storeConfig.webUrl,
            message: result ? 'Opening YouCam app...' : 'Opening YouCam website...'
        };
    }

    /**
     * Open Nano Banana for image generation
     */
    openNanoBanana(): DeepLinkResult {
        const url = 'https://nanobanana.com';
        const result = this.tryOpenLink(url);

        return {
            success: result,
            openedUrl: url,
            message: 'Opening Nano Banana...'
        };
    }

    /**
     * Share product to social media
     */
    shareProduct(product: { name: string; brand: string; price: number; currency: string; url: string }): void {
        const text = `Check out ${product.brand} ${product.name} - ${product.currency}${product.price}`;
        const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(product.url)}`;
        window.open(shareUrl, '_blank');
    }

    /**
     * Compare prices across stores
     */
    comparePrices(productName: string): void {
        const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(productName + ' price')}`;
        window.open(googleSearchUrl, '_blank');
    }

    /**
     * Find nearby physical stores
     */
    findNearbyStores(productName: string, location?: string): void {
        const query = location
            ? `${encodeURIComponent(productName)} nearby ${encodeURIComponent(location)}`
            : `${encodeURIComponent(productName)} nearby me`;
        const mapsUrl = `https://www.google.com/maps/search/${query}`;
        window.open(mapsUrl, '_blank');
    }

    /**
     * Try to open a link, return success status
     */
    private tryOpenLink(link: string, fallback?: string): boolean {
        try {
            // Try to open the link
            window.location.href = link;

            // If we're still here after a short delay, the link might have failed
            // (this is a heuristic since we can't reliably detect app launches)
            setTimeout(() => {
                // If the page hasn't changed, try fallback
                if (fallback && window.location.href === window.location.href) {
                    window.location.href = fallback;
                }
            }, 500);

            return true;
        } catch (error) {
            // Fallback to web URL if app link fails
            if (fallback) {
                window.location.href = fallback;
            }
            return false;
        }
    }

    /**
     * Get all available stores for beauty products
     */
    getAvailableStores(): { name: string; displayName: string }[] {
        return Object.keys(STORE_DEEP_LINKS).map(key => ({
            name: key,
            displayName: key
        }));
    }

    /**
     * Check if a store has a mobile app
     */
    hasMobileApp(storeName: string): boolean {
        const storeConfig = STORE_DEEP_LINKS[storeName];
        return !!(storeConfig?.iosAppId || storeConfig?.androidPkg);
    }

    /**
     * Get store app configuration
     */
    getStoreConfig(storeName: string) {
        return STORE_DEEP_LINKS[storeName];
    }
}
