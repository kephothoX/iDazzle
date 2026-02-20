// Google Gemini API Service for live fashion, clothing, and makeup data

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { APP_ENVIRONMENT, AppEnvironment } from '../app.config';

export interface GeminiResponse {
    candidates: {
        content: {
            parts: {
                text: string;
            }[];
        };
    }[];
}

export interface LiveProduct {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    currency: string;
    imageUrl: string;
    productUrl: string;
    store: string;
    rating?: number;
    reviews?: number;
    inStock: boolean;
    description?: string;
    colors?: string[];
    sizes?: string[];
}

export interface SearchParams {
    query: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    color?: string;
    store?: string;
}

export interface MakeupArtist {
    id: string;
    name: string;
    specialty: string[];
    location: string;
    address: string;
    phone: string;
    email?: string;
    website?: string;
    rating: number;
    reviews: number;
    priceRange: string;
    availability: string;
    portfolio: string[];
    certifications?: string[];
    experience: number;
    description?: string;
}

export interface MakeupShop {
    id: string;
    name: string;
    location: string;
    address: string;
    phone: string;
    email?: string;
    website?: string;
    rating: number;
    reviews: number;
    priceRange: string;
    products: string[];
    brands: string[];
    openingHours: string;
    services: string[];
    description?: string;
}

export interface BeautyService {
    id: string;
    name: string;
    type: 'salon' | 'spa' | 'beauty_bar' | 'makeup_studio';
    location: string;
    address: string;
    phone: string;
    website?: string;
    rating: number;
    reviews: number;
    priceRange: string;
    services: string[];
    openingHours: string;
    certifications?: string[];
    description?: string;
}

@Injectable({
    providedIn: 'root'
})
export class GeminiAPIService {
    private http = inject(HttpClient);
    private env = inject(APP_ENVIRONMENT);
    private backendUrl = this.env.backendUrl;

    /**
     * Search for makeup artists using Gemini AI
     */
    searchMakeupArtists(
        location: string,
        specialty?: string,
        priceRange?: string
    ): Observable<MakeupArtist[]> {
        const prompt = this.buildMakeupArtistSearchPrompt(location, specialty, priceRange);
        return this.callGemini(prompt).pipe(
            map(response => this.parseMakeupArtistResponse(response, location))
        );
    }

    /**
     * Search for makeup shops using Gemini AI
     */
    searchMakeupShops(
        location: string,
        products?: string[],
        services?: string[]
    ): Observable<MakeupShop[]> {
        const prompt = this.buildMakeupShopSearchPrompt(location, products, services);
        return this.callGemini(prompt).pipe(
            map(response => this.parseMakeupShopResponse(response, location))
        );
    }

    /**
     * Search for beauty services (salons, spas, etc.)
     */
    searchBeautyServices(
        location: string,
        serviceType?: string,
        priceRange?: string
    ): Observable<BeautyService[]> {
        const prompt = this.buildBeautyServiceSearchPrompt(location, serviceType, priceRange);
        return this.callGemini(prompt).pipe(
            map(response => this.parseBeautyServiceResponse(response, location))
        );
    }

    /**
     * Get complete beauty resources for a location
     */
    getBeautyResources(location: string): Observable<{
        artists: MakeupArtist[];
        shops: MakeupShop[];
        services: BeautyService[];
    }> {
        const prompt = `Find all beauty resources in ${location} including: makeup artists, makeup shops, salons, spas, and beauty studios. Return JSON with "artists" array (name, specialty, location, address, phone, rating, price range), "shops" array (name, location, address, phone, products, brands, rating), and "services" array (name, type, location, address, phone, services, rating, price range).`;

        return this.callGemini(prompt).pipe(
            map(response => this.parseBeautyResourcesResponse(response, location))
        );
    }

    // Private helper methods

    private callGemini(prompt: string): Observable<string> {
        const url = `${this.backendUrl}/api/gemini`;
        const body = {
            prompt
        };

        return this.http.post<GeminiResponse>(url, body).pipe(
            map(response => {
                if (response.candidates?.[0]?.content?.parts?.[0]?.text) {
                    return response.candidates[0].content.parts[0].text;
                }
                return '';
            })
        );
    }

    private buildMakeupArtistSearchPrompt(location: string, specialty?: string, priceRange?: string): string {
        return `Find makeup artists${specialty ? ` specializing in ${specialty}` : ''} near ${location}${priceRange ? ` with price range ${priceRange}` : ''}. Return JSON array with: name, specialty (array), location, address, phone, email, website, rating, reviews count, price range, availability, portfolio (array of image URLs), certifications (array), years of experience, and description.`;
    }

    private buildMakeupShopSearchPrompt(location: string, products?: string[], services?: string[]): string {
        return `Find makeup shops near ${location}${products ? ` selling ${products.join(', ')}` : ''}${services ? ` offering ${services.join(', ')}` : ''}. Return JSON array with: name, location, address, phone, email, website, rating, reviews count, price range, products (array), brands (array), opening hours, services (array), and description.`;
    }

    private buildBeautyServiceSearchPrompt(location: string, serviceType?: string, priceRange?: string): string {
        return `Find beauty services${serviceType ? ` (${serviceType})` : ''} near ${location}${priceRange ? ` with price range ${priceRange}` : ''}. Return JSON array with: name, type (salon/spa/beauty_bar/makeup_studio), location, address, phone, website, rating, reviews count, price range, services (array), opening hours, certifications (array), and description.`;
    }

    private parseMakeupArtistResponse(text: string, location: string): MakeupArtist[] {
        try {
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const data = JSON.parse(jsonMatch[0]);
                return data.map((item: any, index: number) => ({
                    id: `artist-${Date.now()}-${index}`,
                    name: item.name || '',
                    specialty: item.specialty || [],
                    location: item.location || location,
                    address: item.address || '',
                    phone: item.phone || '',
                    email: item.email,
                    website: item.website,
                    rating: item.rating || 0,
                    reviews: item.reviews || 0,
                    priceRange: item.priceRange || '$$',
                    availability: item.availability || 'Contact for availability',
                    portfolio: item.portfolio || [],
                    certifications: item.certifications || [],
                    experience: item.experience || 0,
                    description: item.description
                }));
            }
        } catch (e) {
            console.error('Error parsing makeup artists:', e);
        }
        return [];
    }

    private parseMakeupShopResponse(text: string, location: string): MakeupShop[] {
        try {
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const data = JSON.parse(jsonMatch[0]);
                return data.map((item: any, index: number) => ({
                    id: `shop-${Date.now()}-${index}`,
                    name: item.name || '',
                    location: item.location || location,
                    address: item.address || '',
                    phone: item.phone || '',
                    email: item.email,
                    website: item.website,
                    rating: item.rating || 0,
                    reviews: item.reviews || 0,
                    priceRange: item.priceRange || '$$',
                    products: item.products || [],
                    brands: item.brands || [],
                    openingHours: item.openingHours || 'Contact for hours',
                    services: item.services || [],
                    description: item.description
                }));
            }
        } catch (e) {
            console.error('Error parsing makeup shops:', e);
        }
        return [];
    }

    private parseBeautyServiceResponse(text: string, location: string): BeautyService[] {
        try {
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const data = JSON.parse(jsonMatch[0]);
                return data.map((item: any, index: number) => ({
                    id: `service-${Date.now()}-${index}`,
                    name: item.name || '',
                    type: item.type || 'salon',
                    location: item.location || location,
                    address: item.address || '',
                    phone: item.phone || '',
                    website: item.website,
                    rating: item.rating || 0,
                    reviews: item.reviews || 0,
                    priceRange: item.priceRange || '$$',
                    services: item.services || [],
                    openingHours: item.openingHours || 'Contact for hours',
                    certifications: item.certifications || [],
                    description: item.description
                }));
            }
        } catch (e) {
            console.error('Error parsing beauty services:', e);
        }
        return [];
    }

    private parseBeautyResourcesResponse(text: string, location: string): {
        artists: MakeupArtist[];
        shops: MakeupShop[];
        services: BeautyService[];
    } {
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const data = JSON.parse(jsonMatch[0]);
                return {
                    artists: this.parseMakeupArtistResponse(JSON.stringify(data.artists || []), location),
                    shops: this.parseMakeupShopResponse(JSON.stringify(data.shops || []), location),
                    services: this.parseBeautyServiceResponse(JSON.stringify(data.services || []), location)
                };
            }
        } catch (e) {
            console.error('Error parsing beauty resources:', e);
        }
        return { artists: [], shops: [], services: [] };
    }
}
