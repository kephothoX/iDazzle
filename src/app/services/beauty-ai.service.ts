import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { APP_ENVIRONMENT, AppEnvironment } from '../app.config';
import {
    BeautyAnalysisResult,
    BeautyData,
    EnhancedProduct,
    NaturalRemedy,
    FashionRecommendation,
    VirtualTryOnResult,
    STORE_DEEP_LINKS
} from '../models/beauty.model';
import { DeepLinkService } from './deep-link.service';
import { NanoBananaService } from './nano-banana.service';

@Injectable({
    providedIn: 'root'
})
export class BeautyAIService {
    private http = inject(HttpClient);
    private env = inject(APP_ENVIRONMENT);
    private deepLinkService = inject(DeepLinkService);
    private nanoBananaService = inject(NanoBananaService);

    // API configuration - not currently used but available for future implementation
    private apiUrl = this.env.youcamApiUrl;
    private apiKey = this.env.youcamApiKey;

    /**
     * Comprehensive beauty analysis including skin, products, and fashion
     */
    analyzeBeauty(imageBase64: string): Observable<BeautyAnalysisResult> {
        // Return mock data for demonstration
        return this.getMockBeautyAnalysis();
    }

    /**
     * Get product recommendations with location and pricing
     */
    getProductsWithLocation(
        category: string,
        userLocation?: { lat: number; lng: number }
    ): Observable<EnhancedProduct[]> {
        return this.getMockProducts(category);
    }

    /**
     * Get natural remedies for skin concerns
     */
    getNaturalRemedies(concerns: string[]): Observable<NaturalRemedy[]> {
        return this.getMockRemedies(concerns);
    }

    /**
     * Virtual try-on for fashion items
     */
    virtualTryOn(imageBase64: string, productId: string): Observable<VirtualTryOnResult> {
        return of({
            success: true,
            resultImageUrl: '',
            productId,
            fittingScore: 85,
            styleMatch: 92,
            colorMatch: 88,
            suggestions: [
                'This style complements your face shape well',
                'Consider pairing with gold accessories for your warm undertone'
            ]
        }).pipe(delay(1500));
    }

    /**
     * Get fashion recommendations based on analysis
     */
    getFashionRecommendations(undertone: string, bodyType?: string): Observable<FashionRecommendation[]> {
        return this.getMockFashion(undertone);
    }

    // ==================== REDIRECT METHODS ====================

    /**
     * Redirect user to buy a product at the best price
     */
    redirectToBuy(product: EnhancedProduct): { success: boolean; message: string; openedUrl?: string } {
        // Find the cheapest available option
        let bestOption = product.availability[0];
        for (const option of product.availability) {
            if (option.price < bestOption.price) {
                bestOption = option;
            }
        }

        if (bestOption.url) {
            const result = this.deepLinkService.openProductLink(bestOption.storeName, bestOption.url);
            return {
                success: result.success,
                message: result.message || `Opening ${bestOption.storeName}...`,
                openedUrl: result.openedUrl
            };
        }

        // No URL, try to open store page
        const storeResult = this.deepLinkService.openStore(bestOption.storeName);
        return {
            success: storeResult.success,
            message: storeResult.message || `Opening ${bestOption.storeName}...`
        };
    }

    /**
     * Redirect user to compare prices
     */
    comparePrices(productName: string): void {
        this.deepLinkService.comparePrices(productName);
    }

    /**
     * Redirect user to find nearby physical stores
     */
    findNearbyStores(productName: string, location?: string): void {
        this.deepLinkService.findNearbyStores(productName, location);
    }

    /**
     * Redirect user to YouCam for advanced editing
     */
    openYouCam(): void {
        this.deepLinkService.openYouCam();
    }

    /**
     * Redirect user to Nano Banana for image generation
     */
    openNanoBanana(): void {
        this.deepLinkService.openNanoBanana();
    }

    /**
     * Share product on social media
     */
    shareProduct(product: EnhancedProduct): void {
        this.deepLinkService.shareProduct({
            name: product.name,
            brand: product.brand,
            price: product.price,
            currency: product.currency,
            url: product.availability[0]?.url || ''
        });
    }

    /**
     * Get product with deep links
     */
    getProductWithDeepLinks(productId: string): Observable<EnhancedProduct & { deepLinks: { store: string; appUrl: string; webUrl: string }[] } | null> {
        // In a real app, this would fetch from an API
        return this.getMockProducts('skincare').pipe(
            delay(300),
            (source) => new Observable(subscriber => {
                source.subscribe({
                    next: (products) => {
                        const product = products.find(p => p.id === productId);
                        if (product) {
                            const deepLinks = product.availability.map(a => ({
                                store: a.storeName,
                                appUrl: STORE_DEEP_LINKS[a.storeName]?.appLink + (a.url || '') || '',
                                webUrl: a.url || STORE_DEEP_LINKS[a.storeName]?.webUrl || ''
                            }));
                            subscriber.next({ ...product, deepLinks });
                        } else {
                            subscriber.next(null);
                        }
                        subscriber.complete();
                    },
                    error: (err) => subscriber.error(err)
                });
            })
        );
    }

    private getMockBeautyAnalysis(): Observable<BeautyAnalysisResult> {
        const mockData: BeautyData = {
            faceAnalysis: {
                faceShape: {
                    type: 'oval',
                    confidence: 0.92,
                    characteristics: [
                        'Balanced proportions',
                        'Slightly wider forehead than chin',
                        'Gently curved jawline'
                    ]
                },
                skinAnalysis: {
                    skinType: 'combination',
                    tone: 'medium',
                    undertone: 'warm',
                    concerns: [
                        {
                            type: 'Fine Lines',
                            severity: 'mild',
                            location: 'forehead',
                            improvementPotential: 85
                        },
                        {
                            type: 'Uneven Texture',
                            severity: 'mild',
                            location: 'cheeks',
                            improvementPotential: 90
                        },
                        {
                            type: 'Dark Circles',
                            severity: 'moderate',
                            location: 'under eyes',
                            improvementPotential: 75
                        }
                    ],
                    hydrationLevel: 68,
                    oiliness: 42,
                    texture: 75,
                    poreVisibility: 'moderate',
                    wrinkles: {
                        foreheadLines: 'fine',
                        crowsFeet: 'none',
                        nasolabialFolds: 'fine',
                        overallScore: 82
                    },
                    pigmentation: {
                        darkSpots: 15,
                        evenness: 78,
                        redness: 22,
                        hyperpigmentation: false
                    },
                    acne: {
                        severity: 'mild',
                        type: ['whiteheads'],
                        affectedAreas: ['chin'],
                        scarring: false
                    }
                },
                features: {
                    eyeColor: 'Brown',
                    eyeShape: 'Almond',
                    eyebrowShape: 'Naturally arched',
                    lipShape: 'Full',
                    noseShape: 'Straight',
                    jawline: 'Defined',
                    cheekbones: 'High',
                    foreheadSize: 'Medium',
                    facialSymmetry: 87
                },
                demographics: {
                    estimatedAge: 28,
                    skinAge: 26,
                    gender: 'Female'
                },
                beautyScore: 88
            },
            skinImprovementPlan: {
                dailyRoutine: {
                    morning: [
                        {
                            order: 1,
                            category: 'Cleanser',
                            action: 'Gentle foaming cleanser',
                            duration: '60 seconds',
                            purpose: 'Remove overnight oil and prep skin',
                            keyIngredients: ['Hyaluronic Acid', 'Green Tea'],
                            productSuggestion: {
                                id: 'p1',
                                name: 'Gentle Foaming Cleanser',
                                brand: 'CeraVe',
                                category: 'Cleanser',
                                price: 15.99,
                                currency: 'USD',
                                rating: 4.7,
                                reviews: 12453,
                                description: 'Gentle, fragrance-free foaming cleanser',
                                keyIngredients: ['Hyaluronic Acid', 'Ceramides', 'Niacinamide'],
                                suitableFor: {
                                    skinTypes: ['combination', 'oily', 'normal'],
                                    concerns: ['dryness', 'sensitivity']
                                },
                                usage: {
                                    instructions: 'Massage onto wet face, rinse thoroughly',
                                    frequency: 'Twice daily',
                                    amount: 'Pea-sized'
                                },
                                availability: [
                                    {
                                        storeName: 'Amazon',
                                        storeType: 'online',
                                        url: 'https://amazon.com',
                                        price: 15.99,
                                        currency: 'USD',
                                        inStock: true,
                                        deliveryOptions: [
                                            { type: 'standard', estimatedDays: '3-5', cost: 0, freeAbove: 25 },
                                            { type: 'express', estimatedDays: '1-2', cost: 5.99 }
                                        ]
                                    },
                                    {
                                        storeName: 'Target',
                                        storeType: 'both',
                                        location: {
                                            name: 'Target Westfield',
                                            address: '123 Main St',
                                            city: 'Nairobi',
                                            country: 'Kenya',
                                            distance: 2.5,
                                            distanceUnit: 'km',
                                            openingHours: '9AM-9PM'
                                        },
                                        price: 16.49,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 2,
                            category: 'Toner',
                            action: 'Apply hydrating toner',
                            duration: '30 seconds',
                            purpose: 'Balance pH and add hydration',
                            keyIngredients: ['Niacinamide', 'Rose Water'],
                            productSuggestion: {
                                id: 'p2',
                                name: 'Hydrating Toner',
                                brand: 'Paula\'s Choice',
                                category: 'Toner',
                                price: 24.00,
                                currency: 'USD',
                                rating: 4.6,
                                reviews: 8721,
                                description: 'Balancing toner with antioxidants',
                                keyIngredients: ['Niacinamide', 'Hyaluronic Acid'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['dullness', 'uneven tone']
                                },
                                usage: {
                                    instructions: 'Apply with cotton pad or hands',
                                    frequency: 'Twice daily',
                                    amount: '3-4 drops'
                                },
                                availability: [
                                    {
                                        storeName: 'Sephora',
                                        storeType: 'both',
                                        url: 'https://sephora.com',
                                        price: 24.00,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 3,
                            category: 'Serum',
                            action: 'Apply Vitamin C serum',
                            duration: '60 seconds',
                            purpose: 'Brighten and protect from environmental damage',
                            keyIngredients: ['Vitamin C', 'Vitamin E', 'Ferulic Acid'],
                            productSuggestion: {
                                id: 'p3',
                                name: 'C E Ferulic',
                                brand: 'SkinCeuticals',
                                category: 'Serum',
                                price: 169.00,
                                currency: 'USD',
                                rating: 4.9,
                                reviews: 5432,
                                description: 'Gold standard Vitamin C serum',
                                keyIngredients: ['15% Vitamin C', 'Vitamin E', 'Ferulic Acid'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['aging', 'dullness', 'sun damage']
                                },
                                usage: {
                                    instructions: 'Apply 4-5 drops to face and neck',
                                    frequency: 'Every morning',
                                    amount: '4-5 drops'
                                },
                                availability: [
                                    {
                                        storeName: 'SkinCeuticals Official',
                                        storeType: 'online',
                                        url: 'https://skinceuticals.com',
                                        price: 169.00,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: false,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 4,
                            category: 'Moisturizer',
                            action: 'Apply lightweight moisturizer',
                            duration: '30 seconds',
                            purpose: 'Lock in hydration and prep for sunscreen',
                            keyIngredients: ['Ceramides', 'Squalane'],
                            productSuggestion: {
                                id: 'p4',
                                name: 'Daily Moisturizing Lotion',
                                brand: 'CeraVe',
                                category: 'Moisturizer',
                                price: 13.99,
                                currency: 'USD',
                                rating: 4.8,
                                reviews: 23456,
                                description: 'Lightweight, non-comedogenic moisturizer',
                                keyIngredients: ['Ceramides', 'Hyaluronic Acid', 'Niacinamide'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['dryness', 'barrier repair']
                                },
                                usage: {
                                    instructions: 'Apply evenly to face and neck',
                                    frequency: 'Twice daily',
                                    amount: 'Dime-sized'
                                },
                                availability: [
                                    {
                                        storeName: 'Walgreens',
                                        storeType: 'both',
                                        price: 13.99,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 5,
                            category: 'Sunscreen',
                            action: 'Apply broad-spectrum SPF 50',
                            duration: '30 seconds',
                            purpose: 'Protect from UV damage and premature aging',
                            keyIngredients: ['Zinc Oxide', 'Niacinamide'],
                            productSuggestion: {
                                id: 'p5',
                                name: 'UV Clear SPF 46',
                                brand: 'EltaMD',
                                category: 'Sunscreen',
                                price: 41.00,
                                currency: 'USD',
                                rating: 4.8,
                                reviews: 15678,
                                description: 'Lightweight, oil-free sunscreen',
                                keyIngredients: ['Zinc Oxide', 'Niacinamide', 'Hyaluronic Acid'],
                                suitableFor: {
                                    skinTypes: ['all', 'sensitive', 'acne-prone'],
                                    concerns: ['sun protection', 'hyperpigmentation']
                                },
                                usage: {
                                    instructions: 'Apply generously 15 min before sun exposure',
                                    frequency: 'Every morning, reapply every 2 hours',
                                    amount: 'Nickel-sized for face'
                                },
                                availability: [
                                    {
                                        storeName: 'Dermstore',
                                        storeType: 'online',
                                        url: 'https://dermstore.com',
                                        price: 41.00,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        }
                    ],
                    evening: [
                        {
                            order: 1,
                            category: 'Oil Cleanser',
                            action: 'Double cleanse with oil cleanser',
                            duration: '60 seconds',
                            purpose: 'Remove makeup and sunscreen',
                            keyIngredients: ['Jojoba Oil', 'Vitamin E'],
                            productSuggestion: {
                                id: 'p6',
                                name: 'Cleansing Oil',
                                brand: 'DHC',
                                category: 'Cleanser',
                                price: 28.00,
                                currency: 'USD',
                                rating: 4.6,
                                reviews: 9876,
                                description: 'Olive oil-based cleansing oil',
                                keyIngredients: ['Olive Oil', 'Vitamin E', 'Rosemary'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['makeup removal', 'dryness']
                                },
                                usage: {
                                    instructions: 'Massage onto dry face, emulsify with water',
                                    frequency: 'Every evening',
                                    amount: '2-3 pumps'
                                },
                                availability: [
                                    {
                                        storeName: 'Amazon',
                                        storeType: 'online',
                                        price: 28.00,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: false,
                                isVegan: false,
                                isOrganic: false
                            }
                        },
                        {
                            order: 2,
                            category: 'Cleanser',
                            action: 'Second cleanse with water-based cleanser',
                            duration: '60 seconds',
                            purpose: 'Deep clean pores',
                            keyIngredients: ['Salicylic Acid', 'Tea Tree'],
                            productSuggestion: {
                                id: 'p1',
                                name: 'Gentle Foaming Cleanser',
                                brand: 'CeraVe',
                                category: 'Cleanser',
                                price: 15.99,
                                currency: 'USD',
                                rating: 4.7,
                                reviews: 12453,
                                description: 'Gentle, fragrance-free foaming cleanser',
                                keyIngredients: ['Hyaluronic Acid', 'Ceramides', 'Niacinamide'],
                                suitableFor: {
                                    skinTypes: ['combination', 'oily', 'normal'],
                                    concerns: ['dryness', 'sensitivity']
                                },
                                usage: {
                                    instructions: 'Massage onto wet face, rinse thoroughly',
                                    frequency: 'Twice daily',
                                    amount: 'Pea-sized'
                                },
                                availability: [],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 3,
                            category: 'Treatment',
                            action: 'Apply retinol (every other night)',
                            duration: '30 seconds',
                            purpose: 'Boost cell turnover and reduce fine lines',
                            keyIngredients: ['Retinol', 'Squalane'],
                            productSuggestion: {
                                id: 'p7',
                                name: 'Retinol 0.5 in Squalane',
                                brand: 'The Ordinary',
                                category: 'Treatment',
                                price: 5.80,
                                currency: 'USD',
                                rating: 4.5,
                                reviews: 18234,
                                description: 'Gentle retinol in stabilizing squalane',
                                keyIngredients: ['0.5% Retinol', 'Squalane'],
                                suitableFor: {
                                    skinTypes: ['normal', 'oily'],
                                    concerns: ['aging', 'texture', 'fine lines']
                                },
                                usage: {
                                    instructions: 'Apply pea-sized amount at night',
                                    frequency: 'Every other night initially',
                                    amount: 'Pea-sized'
                                },
                                availability: [
                                    {
                                        storeName: 'The Ordinary',
                                        storeType: 'online',
                                        url: 'https://theordinary.com',
                                        price: 5.80,
                                        currency: 'USD',
                                        inStock: true
                                    },
                                    {
                                        storeName: 'Sephora',
                                        storeType: 'both',
                                        price: 5.80,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 4,
                            category: 'Moisturizer',
                            action: 'Apply rich night cream',
                            duration: '30 seconds',
                            purpose: 'Deep hydration and repair overnight',
                            keyIngredients: ['Peptides', 'Ceramides', 'Shea Butter'],
                            productSuggestion: {
                                id: 'p8',
                                name: 'PM Facial Moisturizing Lotion',
                                brand: 'CeraVe',
                                category: 'Moisturizer',
                                price: 15.49,
                                currency: 'USD',
                                rating: 4.7,
                                reviews: 19876,
                                description: 'Rich night cream with niacinamide',
                                keyIngredients: ['Ceramides', 'Niacinamide', 'Hyaluronic Acid'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['dryness', 'barrier repair', 'dullness']
                                },
                                usage: {
                                    instructions: 'Apply liberally to face and neck',
                                    frequency: 'Every night',
                                    amount: 'Dime-sized'
                                },
                                availability: [
                                    {
                                        storeName: 'CVS',
                                        storeType: 'both',
                                        price: 15.49,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        }
                    ]
                },
                weeklyRoutine: {
                    morning: [],
                    evening: [
                        {
                            order: 1,
                            category: 'Exfoliation',
                            action: 'Chemical exfoliation (1-2x per week)',
                            duration: '10-15 minutes',
                            purpose: 'Remove dead skin cells and brighten',
                            keyIngredients: ['AHA', 'BHA', 'PHA'],
                            productSuggestion: {
                                id: 'p9',
                                name: 'AHA 30% + BHA 2% Peeling Solution',
                                brand: 'The Ordinary',
                                category: 'Exfoliant',
                                price: 7.20,
                                currency: 'USD',
                                rating: 4.6,
                                reviews: 25678,
                                description: 'Powerful exfoliating treatment',
                                keyIngredients: ['30% AHA', '2% BHA'],
                                suitableFor: {
                                    skinTypes: ['normal', 'oily', 'combination'],
                                    concerns: ['texture', 'dullness', 'congestion']
                                },
                                usage: {
                                    instructions: 'Apply for max 10 minutes, rinse thoroughly',
                                    frequency: '1-2 times per week',
                                    amount: 'Thin layer'
                                },
                                availability: [
                                    {
                                        storeName: 'The Ordinary',
                                        storeType: 'online',
                                        price: 7.20,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        },
                        {
                            order: 2,
                            category: 'Mask',
                            action: 'Hydrating sheet mask (1-2x per week)',
                            duration: '15-20 minutes',
                            purpose: 'Intense hydration boost',
                            keyIngredients: ['Hyaluronic Acid', 'Aloe Vera'],
                            productSuggestion: {
                                id: 'p10',
                                name: 'Hyaluronic Acid Sheet Mask',
                                brand: 'Dr. Jart+',
                                category: 'Mask',
                                price: 8.00,
                                currency: 'USD',
                                rating: 4.5,
                                reviews: 3456,
                                description: 'Hydrating gel mask',
                                keyIngredients: ['Hyaluronic Acid', 'Aloe', 'Bamboo'],
                                suitableFor: {
                                    skinTypes: ['all'],
                                    concerns: ['dehydration', 'dullness']
                                },
                                usage: {
                                    instructions: 'Leave on for 15-20 minutes',
                                    frequency: '1-2 times per week',
                                    amount: 'One sheet'
                                },
                                availability: [
                                    {
                                        storeName: 'Sephora',
                                        storeType: 'both',
                                        price: 8.00,
                                        currency: 'USD',
                                        inStock: true
                                    }
                                ],
                                isCrueltyFree: true,
                                isVegan: true,
                                isOrganic: false
                            }
                        }
                    ]
                },
                monthlyGoals: [
                    {
                        goal: 'Improve skin hydration',
                        currentState: '68% hydration level',
                        targetState: '80% hydration level',
                        timeframe: '4 weeks',
                        actions: [
                            'Use hydrating toner consistently',
                            'Apply hyaluronic acid serum before moisturizer',
                            'Drink 8 glasses of water daily',
                            'Use humidifier while sleeping'
                        ],
                        progress: 0
                    },
                    {
                        goal: 'Reduce fine lines',
                        currentState: 'Visible fine lines on forehead',
                        targetState: 'Softened appearance of fine lines',
                        timeframe: '8-12 weeks',
                        actions: [
                            'Start retinol treatment (every other night)',
                            'Apply Vitamin C serum every morning',
                            'Use peptide-rich night cream',
                            'Always wear SPF 50+'
                        ],
                        progress: 0
                    },
                    {
                        goal: 'Even out skin texture',
                        currentState: 'Uneven texture on cheeks',
                        targetState: 'Smoother, refined texture',
                        timeframe: '6 weeks',
                        actions: [
                            'Weekly chemical exfoliation',
                            'Use niacinamide regularly',
                            'Avoid touching face',
                            'Change pillowcase weekly'
                        ],
                        progress: 0
                    }
                ],
                lifestyleTips: [
                    {
                        category: 'sleep',
                        tip: 'Get 7-8 hours of quality sleep',
                        impact: 'high',
                        explanation: 'Skin repairs itself during deep sleep. Sleep deprivation increases cortisol, leading to inflammation and accelerated aging.'
                    },
                    {
                        category: 'hydration',
                        tip: 'Drink at least 2 liters of water daily',
                        impact: 'high',
                        explanation: 'Proper hydration helps maintain skin elasticity and flushes toxins that can cause breakouts.'
                    },
                    {
                        category: 'sun protection',
                        tip: 'Wear SPF 30+ daily, even indoors',
                        impact: 'high',
                        explanation: 'UV exposure is responsible for 80% of visible skin aging. Blue light from screens also contributes to damage.'
                    },
                    {
                        category: 'stress',
                        tip: 'Practice stress management techniques',
                        impact: 'medium',
                        explanation: 'Chronic stress triggers cortisol production, which can lead to acne, dullness, and premature aging.'
                    },
                    {
                        category: 'exercise',
                        tip: 'Exercise 30 minutes, 4-5 times weekly',
                        impact: 'medium',
                        explanation: 'Exercise increases blood flow, delivering oxygen and nutrients to skin cells while removing waste products.'
                    },
                    {
                        category: 'diet',
                        tip: 'Limit sugar and processed foods',
                        impact: 'medium',
                        explanation: 'Glycation from excess sugar damages collagen and elastin, accelerating aging and causing inflammation.'
                    }
                ],
                dietRecommendations: [
                    {
                        category: 'Antioxidants',
                        foods: [
                            { name: 'Blueberries', nutrients: ['Vitamin C', 'Anthocyanins'], skinBenefit: 'Fights free radicals and brightens skin' },
                            { name: 'Dark Chocolate', nutrients: ['Flavanols', 'Iron'], skinBenefit: 'Improves blood flow and hydration' },
                            { name: 'Spinach', nutrients: ['Vitamin A', 'Vitamin K', 'Iron'], skinBenefit: 'Promotes cell turnover and healing' }
                        ],
                        benefits: 'Protects against environmental damage and premature aging',
                        frequency: 'Daily'
                    },
                    {
                        category: 'Omega-3 Fatty Acids',
                        foods: [
                            { name: 'Salmon', nutrients: ['Omega-3', 'Protein', 'Vitamin D'], skinBenefit: 'Reduces inflammation and maintains moisture barrier' },
                            { name: 'Walnuts', nutrients: ['Omega-3', 'Vitamin E', 'Zinc'], skinBenefit: 'Strengthens skin barrier' },
                            { name: 'Flaxseeds', nutrients: ['ALA', 'Fiber', 'Lignans'], skinBenefit: 'Improves skin hydration' }
                        ],
                        benefits: 'Maintains skin barrier and reduces inflammation',
                        frequency: '3-4 times per week'
                    },
                    {
                        category: 'Collagen Boosters',
                        foods: [
                            { name: 'Bone Broth', nutrients: ['Collagen', 'Glycine', 'Proline'], skinBenefit: 'Supports collagen production' },
                            { name: 'Citrus Fruits', nutrients: ['Vitamin C', 'Antioxidants'], skinBenefit: 'Essential for collagen synthesis' },
                            { name: 'Bell Peppers', nutrients: ['Vitamin C', 'Carotenoids'], skinBenefit: 'Boosts collagen and fights wrinkles' }
                        ],
                        benefits: 'Supports natural collagen production for firmer skin',
                        frequency: 'Daily'
                    }
                ],
                expectedTimeline: [
                    {
                        phase: 1,
                        duration: 'Weeks 1-2',
                        focus: 'Building the routine',
                        expectedResults: [
                            'Skin may purge initially',
                            'Improved hydration',
                            'Reduced surface dryness'
                        ],
                        products: []
                    },
                    {
                        phase: 2,
                        duration: 'Weeks 3-4',
                        focus: 'Adjustment period',
                        expectedResults: [
                            'Reduced purging',
                            'More balanced oil production',
                            'Improved glow'
                        ],
                        products: []
                    },
                    {
                        phase: 3,
                        duration: 'Weeks 5-8',
                        focus: 'Visible improvements',
                        expectedResults: [
                            'Noticeable texture improvement',
                            'Brighter complexion',
                            'Reduced appearance of fine lines'
                        ],
                        products: []
                    },
                    {
                        phase: 4,
                        duration: 'Weeks 9-12',
                        focus: 'Significant results',
                        expectedResults: [
                            'Major improvement in skin quality',
                            'Even skin tone',
                            'Visible reduction in concerns'
                        ],
                        products: []
                    }
                ]
            },
            naturalRemedies: [
                {
                    id: 'nr1',
                    name: 'Honey & Oatmeal Face Mask',
                    targetConcern: 'Dryness & Sensitivity',
                    ingredients: [
                        {
                            name: 'Raw Honey',
                            quantity: '2 tablespoons',
                            benefit: 'Natural humectant with antibacterial properties',
                            availability: 'easy',
                            estimatedCost: '$0.50'
                        },
                        {
                            name: 'Ground Oatmeal',
                            quantity: '1 tablespoon',
                            benefit: 'Soothes irritation and gently exfoliates',
                            availability: 'easy',
                            estimatedCost: '$0.20'
                        },
                        {
                            name: 'Plain Yogurt',
                            quantity: '1 tablespoon',
                            benefit: 'Contains lactic acid for gentle exfoliation',
                            availability: 'easy',
                            estimatedCost: '$0.30'
                        }
                    ],
                    preparation: 'Mix all ingredients in a bowl until you get a smooth paste. If too thick, add a few drops of warm water.',
                    application: 'Apply evenly to clean, damp face avoiding the eye area. Leave on for 15-20 minutes.',
                    frequency: '2-3 times per week',
                    expectedResults: 'Softer, more hydrated skin within 2 weeks. Reduced redness and irritation.',
                    precautions: ['Patch test first if you have allergies', 'Avoid if allergic to bee products'],
                    rating: 4.8,
                    reviews: 1234
                },
                {
                    id: 'nr2',
                    name: 'Green Tea & Aloe Vera Toner',
                    targetConcern: 'Oiliness & Large Pores',
                    ingredients: [
                        {
                            name: 'Green Tea',
                            quantity: '1 cup (cooled)',
                            benefit: 'Rich in antioxidants, reduces sebum and inflammation',
                            availability: 'easy',
                            estimatedCost: '$0.20'
                        },
                        {
                            name: 'Aloe Vera Gel',
                            quantity: '2 tablespoons',
                            benefit: 'Hydrates without clogging pores, soothes skin',
                            availability: 'easy',
                            estimatedCost: '$0.50',
                            alternatives: ['Fresh aloe vera leaf']
                        },
                        {
                            name: 'Witch Hazel',
                            quantity: '1 tablespoon',
                            benefit: 'Natural astringent that tightens pores',
                            availability: 'moderate',
                            estimatedCost: '$1.00'
                        }
                    ],
                    preparation: 'Brew green tea and let it cool completely. Mix with aloe vera gel and witch hazel. Store in a spray bottle in the refrigerator.',
                    application: 'Spray onto clean face or apply with cotton pad after cleansing. Can be used morning and evening.',
                    frequency: 'Daily, up to twice a day',
                    expectedResults: 'Reduced oiliness within 1 week. Smaller-looking pores within 2-3 weeks.',
                    precautions: ['Use within 1 week', 'Store refrigerated', 'Discontinue if irritation occurs'],
                    rating: 4.6,
                    reviews: 892
                },
                {
                    id: 'nr3',
                    name: 'Turmeric & Papaya Brightening Mask',
                    targetConcern: 'Dark Spots & Uneven Tone',
                    ingredients: [
                        {
                            name: 'Ripe Papaya',
                            quantity: '2 tablespoons (mashed)',
                            benefit: 'Contains papain enzyme that gently exfoliates and brightens',
                            availability: 'easy',
                            estimatedCost: '$1.00'
                        },
                        {
                            name: 'Turmeric Powder',
                            quantity: '1/4 teaspoon',
                            benefit: 'Natural anti-inflammatory and brightening agent',
                            availability: 'easy',
                            estimatedCost: '$0.10'
                        },
                        {
                            name: 'Lemon Juice',
                            quantity: '1 teaspoon',
                            benefit: 'Natural vitamin C source for brightening',
                            availability: 'easy',
                            estimatedCost: '$0.20'
                        },
                        {
                            name: 'Honey',
                            quantity: '1 teaspoon',
                            benefit: 'Moisturizes and has antibacterial properties',
                            availability: 'easy',
                            estimatedCost: '$0.25'
                        }
                    ],
                    preparation: 'Mash ripe papaya and mix with turmeric, lemon juice, and honey until smooth.',
                    application: 'Apply to clean face, avoiding eye area. Leave for 10-15 minutes, then rinse with lukewarm water.',
                    frequency: '1-2 times per week',
                    expectedResults: 'Brighter complexion within 3-4 weeks. Reduced appearance of dark spots over 6-8 weeks.',
                    precautions: [
                        'Turmeric may temporarily stain skin yellow - use at night',
                        'Discontinue if irritation occurs',
                        'Always do patch test first',
                        'Apply SPF after use as skin will be more sensitive'
                    ],
                    rating: 4.5,
                    reviews: 756
                },
                {
                    id: 'nr4',
                    name: 'Coffee & Coconut Oil Scrub',
                    targetConcern: 'Dull Skin & Cellulite',
                    ingredients: [
                        {
                            name: 'Ground Coffee',
                            quantity: '1/2 cup',
                            benefit: 'Exfoliates and stimulates circulation, reduces appearance of cellulite',
                            availability: 'easy',
                            estimatedCost: '$0.50'
                        },
                        {
                            name: 'Coconut Oil',
                            quantity: '1/4 cup (melted)',
                            benefit: 'Deeply moisturizes and has antimicrobial properties',
                            availability: 'easy',
                            estimatedCost: '$0.75'
                        },
                        {
                            name: 'Brown Sugar',
                            quantity: '2 tablespoons',
                            benefit: 'Gentle exfoliant that dissolves to prevent over-scrubbing',
                            availability: 'easy',
                            estimatedCost: '$0.15'
                        }
                    ],
                    preparation: 'Mix all ingredients in a bowl. Store in an airtight container.',
                    application: 'In the shower, massage onto damp skin in circular motions. Focus on rough areas like elbows, knees, and thighs.',
                    frequency: '2-3 times per week',
                    expectedResults: 'Immediately smoother skin. Reduced appearance of cellulite over 4-6 weeks with consistent use.',
                    precautions: [
                        'Not for face - too abrasive',
                        'Be careful in shower as oil makes surfaces slippery',
                        'May clog drains - use drain cover'
                    ],
                    rating: 4.7,
                    reviews: 1102
                },
                {
                    id: 'nr5',
                    name: 'Rose Water & Glycerin Night Serum',
                    targetConcern: 'Dehydration & Fine Lines',
                    ingredients: [
                        {
                            name: 'Rose Water',
                            quantity: '2 tablespoons',
                            benefit: 'Hydrates, soothes, and has anti-aging properties',
                            availability: 'easy',
                            estimatedCost: '$0.50'
                        },
                        {
                            name: 'Vegetable Glycerin',
                            quantity: '1 tablespoon',
                            benefit: 'Powerful humectant that draws moisture to skin',
                            availability: 'moderate',
                            estimatedCost: '$0.75'
                        },
                        {
                            name: 'Vitamin E Oil',
                            quantity: '5 drops',
                            benefit: 'Antioxidant that protects and repairs skin',
                            availability: 'moderate',
                            estimatedCost: '$0.30'
                        }
                    ],
                    preparation: 'Mix all ingredients in a small dropper bottle. Shake well before each use.',
                    application: 'Apply 3-4 drops to clean face at night before moisturizer. Gently pat into skin.',
                    frequency: 'Every night',
                    expectedResults: 'Plumper, more hydrated skin within 1 week. Softened fine lines within 4-6 weeks.',
                    precautions: [
                        'Store in cool, dark place',
                        'Use within 2 weeks',
                        'May feel sticky initially - this is normal'
                    ],
                    rating: 4.4,
                    reviews: 567
                }
            ],
            productRecommendations: [],
            fashionRecommendations: []
        };

        return of({
            success: true,
            data: mockData
        }).pipe(delay(2500));
    }

    private getMockProducts(category: string): Observable<EnhancedProduct[]> {
        const products: EnhancedProduct[] = [
            {
                id: 'mp1',
                name: 'Luminous Silk Foundation',
                brand: 'Giorgio Armani',
                category: 'Foundation',
                price: 64.00,
                currency: 'USD',
                originalPrice: 69.00,
                discount: 7,
                rating: 4.9,
                reviews: 15234,
                description: 'Lightweight, buildable coverage with a luminous finish',
                keyIngredients: ['Micro-fil technology', 'Silicone-free'],
                suitableFor: {
                    skinTypes: ['dry', 'normal', 'combination'],
                    concerns: ['dullness', 'uneven tone'],
                    undertones: ['warm', 'neutral']
                },
                usage: {
                    instructions: 'Apply with brush or beauty blender',
                    frequency: 'As needed',
                    amount: '1-2 pumps'
                },
                availability: [
                    {
                        storeName: 'Sephora Westgate',
                        storeType: 'physical',
                        location: {
                            name: 'Sephora',
                            address: 'Westgate Mall, 2nd Floor',
                            city: 'Nairobi',
                            country: 'Kenya',
                            latitude: -1.2654,
                            longitude: 36.8058,
                            distance: 3.2,
                            distanceUnit: 'km',
                            openingHours: '10AM-8PM',
                            phone: '+254 20 123 4567'
                        },
                        price: 64.00,
                        currency: 'USD',
                        inStock: true
                    },
                    {
                        storeName: 'Lookscosmetica.co.ke',
                        storeType: 'online',
                        url: 'https://lookscosmetica.co.ke',
                        price: 62.00,
                        currency: 'USD',
                        inStock: true,
                        deliveryOptions: [
                            { type: 'standard', estimatedDays: '3-5', cost: 5.00 },
                            { type: 'same-day', estimatedDays: '0', cost: 10.00 }
                        ]
                    }
                ],
                isCrueltyFree: false,
                isVegan: false,
                isOrganic: false
            }
        ];

        return of(products).pipe(delay(500));
    }

    private getMockRemedies(concerns: string[]): Observable<NaturalRemedy[]> {
        return of([]).pipe(delay(500));
    }

    private getMockFashion(undertone: string): Observable<FashionRecommendation[]> {
        const fashionRecs: FashionRecommendation[] = [
            {
                id: 'fr1',
                name: 'Warm-Toned Midi Dress',
                category: 'clothing',
                style: 'Bohemian Chic',
                occasion: ['casual', 'brunch', 'date night'],
                colors: [
                    { color: 'Terracotta', hexCode: '#E2725B', complementsUndertone: true, suitability: 'excellent' },
                    { color: 'Mustard Yellow', hexCode: '#FFDB58', complementsUndertone: true, suitability: 'excellent' },
                    { color: 'Olive Green', hexCode: '#808000', complementsUndertone: true, suitability: 'good' }
                ],
                seasonalSuitability: ['spring', 'summer', 'fall'],
                bodyTypeRecommendation: 'Flattering for most body types, especially hourglass and pear shapes',
                matchReason: 'Warm-toned colors complement your warm undertone perfectly, enhancing your natural glow',
                similarProducts: [
                    {
                        id: 'fp1',
                        name: 'Rust Floral Midi Dress',
                        brand: 'Free People',
                        price: 128.00,
                        currency: 'USD',
                        originalPrice: 148.00,
                        discount: 13,
                        sizes: ['XS', 'S', 'M', 'L', 'XL'],
                        colors: ['Rust', 'Sage', 'Navy'],
                        material: '100% Rayon',
                        rating: 4.5,
                        reviews: 342,
                        availability: [
                            {
                                storeName: 'Free People Kenya',
                                storeType: 'online',
                                url: 'https://freepeople.co.ke',
                                price: 128.00,
                                currency: 'USD',
                                inStock: true,
                                deliveryOptions: [
                                    { type: 'standard', estimatedDays: '5-7', cost: 8.00 }
                                ]
                            }
                        ],
                        virtualTryOnAvailable: true
                    },
                    {
                        id: 'fp2',
                        name: 'Mustard Wrap Dress',
                        brand: 'Reformation',
                        price: 198.00,
                        currency: 'USD',
                        sizes: ['XS', 'S', 'M', 'L'],
                        colors: ['Mustard', 'Black'],
                        material: 'Sustainable Viscose',
                        rating: 4.7,
                        reviews: 567,
                        availability: [
                            {
                                storeName: 'Reformation',
                                storeType: 'online',
                                url: 'https://reformation.com',
                                price: 198.00,
                                currency: 'USD',
                                inStock: true
                            }
                        ],
                        virtualTryOnAvailable: true
                    }
                ],
                virtualTryOnAvailable: true
            },
            {
                id: 'fr2',
                name: 'Statement Gold Earrings',
                category: 'accessories',
                style: 'Modern Classic',
                occasion: ['work', 'evening', 'special occasion'],
                colors: [
                    { color: 'Gold', hexCode: '#FFD700', complementsUndertone: true, suitability: 'excellent' },
                    { color: 'Rose Gold', hexCode: '#B76E79', complementsUndertone: true, suitability: 'excellent' }
                ],
                seasonalSuitability: ['all seasons'],
                bodyTypeRecommendation: 'Universally flattering',
                matchReason: 'Gold jewelry complements warm undertones and enhances your natural warmth',
                similarProducts: [
                    {
                        id: 'fp3',
                        name: 'Hammered Gold Hoops',
                        brand: 'Mejuri',
                        price: 95.00,
                        currency: 'USD',
                        sizes: ['One Size'],
                        colors: ['Gold', 'Rose Gold'],
                        material: '14k Gold Vermeil',
                        rating: 4.8,
                        reviews: 1234,
                        availability: [
                            {
                                storeName: 'Mejuri',
                                storeType: 'online',
                                url: 'https://mejuri.com',
                                price: 95.00,
                                currency: 'USD',
                                inStock: true
                            }
                        ],
                        virtualTryOnAvailable: false
                    }
                ],
                virtualTryOnAvailable: false
            }
        ];

        return of(fashionRecs).pipe(delay(800));
    }
}
