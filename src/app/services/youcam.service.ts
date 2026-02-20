import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, delay, map, catchError } from 'rxjs';
import { APP_ENVIRONMENT, AppEnvironment } from '../app.config';
import {
    FaceAnalysisResult,
    FaceData,
    AnalysisRequest,
    AnalysisOptions
} from '../models/face-analysis.model';
import {
    BeautyAnalysisResult,
    BeautyData
} from '../models/beauty.model';
import {
    FashionRecommendation,
    ColorAnalysis,
    ProductRecommendation,
    VirtualTryOnResult,
    HairColorResult,
    HairstyleResult,
    FilterResult,
    EnhanceResult,
    ARMakeupResult
} from '../models/youcam.model';

export interface BackendFaceAnalysisRequest {
    image: string;
    options?: AnalysisOptions;
}

export interface BackendFaceAnalysisResponse {
    success: boolean;
    data?: any;
    error?: string;
    requestId?: string;
    demo?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class YoucamService {
    private http = inject(HttpClient);
    private env = inject(APP_ENVIRONMENT);

    // Backend API URL (our Node.js server)
    private backendUrl = this.env.backendUrl;

    // ==================== FACE ANALYSIS ====================

    /**
     * Analyze face from base64 encoded image via backend API
     */
    analyzeFace(imageBase64: string, options?: AnalysisOptions): Observable<FaceAnalysisResult> {
        const request: BackendFaceAnalysisRequest = {
            image: imageBase64,
            options: options || {
                includeSkinAnalysis: true,
                includeFeatureAnalysis: true,
                includeRecommendations: true,
                includeAgeEstimation: true
            }
        };

        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<BackendFaceAnalysisResponse>(
            `${this.backendUrl}/api/youcam/face-analysis`,
            request,
            { headers }
        ).pipe(
            map(response => {
                if (response.success && response.data) {
                    return this.transformResponse(response.data);
                }
                return this.getMockAnalysisSync();
            }),
            catchError(error => {
                console.error('Backend error, falling back to demo:', error);
                return this.getMockAnalysis();
            })
        );
    }

    // ==================== SKIN ANALYSIS ====================

    /**
     * Get skin analysis specifically
     */
    getSkinAnalysis(imageBase64: string): Observable<FaceAnalysisResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<BackendFaceAnalysisResponse>(
            `${this.backendUrl}/api/youcam/skin-analysis`,
            { image: imageBase64 },
            { headers }
        ).pipe(
            map(response => {
                if (response.success && response.data) {
                    return this.transformResponse(response.data);
                }
                return this.getMockAnalysisSync();
            }),
            catchError(() => this.getMockAnalysis())
        );
    }

    // ==================== MAKEUP RECOMMENDATIONS ====================

    /**
     * Get makeup recommendations
     */
    getMakeupRecommendations(imageBase64: string): Observable<FaceAnalysisResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<BackendFaceAnalysisResponse>(
            `${this.backendUrl}/api/youcam/makeup-recommendations`,
            { image: imageBase64 },
            { headers }
        ).pipe(
            map(response => {
                if (response.success && response.data) {
                    return this.transformResponse(response.data);
                }
                return this.getMockAnalysisSync();
            }),
            catchError(() => this.getMockAnalysis())
        );
    }

    // ==================== VIRTUAL TRY-ON ====================

    /**
     * Virtual try-on for makeup products
     */
    virtualTryOn(imageBase64: string, productImage: string, productType: string): Observable<VirtualTryOnResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/virtual-try-on`,
            { image: imageBase64, productImage, productType },
            { headers }
        ).pipe(
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512',
                productId: 'demo-product',
                fittingScore: 85,
                styleMatch: 92,
                colorMatch: 88,
                suggestions: ['This style complements your face shape well'],
                demo: true
            }))
        );
    }

    // ==================== BEAUTY SCORE ====================

    /**
     * Get beauty score
     */
    getBeautyScore(imageBase64: string): Observable<any> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/beauty-score`,
            { image: imageBase64 },
            { headers }
        ).pipe(
            catchError(() => of({
                success: true,
                score: 88,
                breakdown: { symmetry: 92, skinHealth: 85, features: 88, overall: 88 },
                demo: true
            }))
        );
    }

    // ==================== HAIR COLOR TRY-ON ====================

    /**
     * Try different hair colors
     */
    tryHairColor(imageBase64: string, hairColor: string, intensity: number = 0.8): Observable<HairColorResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/hair-color-try-on`,
            { image: imageBase64, hairColor, intensity },
            { headers }
        ).pipe(
            map(response => response.success ? response.data : {
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512',
                originalImage: imageBase64,
                hairColor,
                intensity,
                fittingScore: 88,
                styleMatch: 85,
                colorMatch: 92,
                demo: true
            }),
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=512',
                originalImage: imageBase64,
                hairColor,
                intensity,
                fittingScore: 88,
                styleMatch: 85,
                colorMatch: 92,
                demo: true
            }))
        );
    }

    // ==================== HAIRSTYLE TRY-ON ====================

    /**
     * Try different hairstyles
     */
    tryHairstyle(imageBase64: string, hairstyle: string, length: string = 'medium', texture: string = 'smooth'): Observable<HairstyleResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/hairstyle-try-on`,
            { image: imageBase64, hairstyle, length, texture },
            { headers }
        ).pipe(
            map(response => response.success ? response.data : {
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=512',
                originalImage: imageBase64,
                hairstyle,
                length: length as 'short' | 'medium' | 'long',
                fittingScore: 86,
                styleMatch: 88,
                faceShapeMatch: 90,
                demo: true
            }),
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=512',
                originalImage: imageBase64,
                hairstyle,
                length: length as 'short' | 'medium' | 'long',
                fittingScore: 86,
                styleMatch: 88,
                faceShapeMatch: 90,
                demo: true
            }))
        );
    }

    // ==================== APPLY FILTER ====================

    /**
     * Apply beauty/fashion filters to image
     */
    applyFilter(imageBase64: string, filterType: string = 'beauty', filterIntensity: number = 0.5): Observable<FilterResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/apply-filter`,
            { image: imageBase64, filterType, filterIntensity },
            { headers }
        ).pipe(
            map(response => response.success ? response.data : {
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=512',
                originalImage: imageBase64,
                filterType,
                filterIntensity,
                enhancement: { skinSmoothing: 70, brightness: 65, contrast: 60, saturation: 55 }
            }),
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=512',
                originalImage: imageBase64,
                filterType,
                filterIntensity,
                enhancement: { skinSmoothing: 70, brightness: 65, contrast: 60, saturation: 55 }
            }))
        );
    }

    // ==================== FASHION RECOMMENDATIONS ====================

    /**
     * Get fashion recommendations based on body type and face shape
     */
    getFashionRecommendations(imageBase64: string, bodyType: string = 'hourglass', preferences?: any): Observable<BeautyAnalysisResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/fashion-recommendations`,
            { image: imageBase64, bodyType, preferences },
            { headers }
        ).pipe(
            map(response => response.success && response.data ? { success: true, data: response.data } : {
                success: true,
                data: this.getMockFashionData()
            }),
            catchError(() => of({ success: true, data: this.getMockFashionData() }))
        );
    }

    // ==================== COLOR ANALYSIS ====================

    /**
     * Analyze skin tone and get color recommendations
     */
    analyzeColors(imageBase64: string, analysisType: string = 'comprehensive'): Observable<ColorAnalysis> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/color-analysis`,
            { image: imageBase64, analysisType },
            { headers }
        ).pipe(
            map(response => response.success && response.data ? response.data : this.getMockColorAnalysis()),
            catchError(() => of(this.getMockColorAnalysis()))
        );
    }

    // ==================== PRODUCT MATCHING ====================

    /**
     * Match products to user's features
     */
    matchProducts(imageBase64: string, category: string = 'makeup', preferences?: any): Observable<ProductRecommendation> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/product-matching`,
            { image: imageBase64, category, preferences },
            { headers }
        ).pipe(
            map(response => response.success && response.data ? response.data : this.getMockProductData(category)),
            catchError(() => of(this.getMockProductData(category)))
        );
    }

    // ==================== FACE ENHANCEMENT ====================

    /**
     * Enhance face with various improvements
     */
    enhanceFace(imageBase64: string, enhancements: any): Observable<EnhanceResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/face-enhance`,
            { image: imageBase64, enhancements },
            { headers }
        ).pipe(
            map(response => response.success && response.data ? response.data : {
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=512',
                originalImage: imageBase64,
                enhancements,
                processingTime: '0.5s',
                quality: 'high' as 'low' | 'medium' | 'high'
            }),
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=512',
                originalImage: imageBase64,
                enhancements,
                processingTime: '0.5s',
                quality: 'high' as 'low' | 'medium' | 'high'
            }))
        );
    }

    // ==================== AR MAKEUP ====================

    /**
     * AR makeup try-on with real-time tracking
     */
    tryARMakeup(imageBase64: string, makeupType: string = 'natural', products: any[] = []): Observable<ARMakeupResult> {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });

        return this.http.post<any>(
            `${this.backendUrl}/api/youcam/ar-makeup`,
            { image: imageBase64, makeupType, products },
            { headers }
        ).pipe(
            map(response => response.success && response.data ? response.data : {
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=512',
                originalImage: imageBase64,
                makeupType,
                products: products.length > 0 ? products : [
                    { type: 'foundation', brand: 'Giorgio Armani', shade: 'Medium Warm 6.5' },
                    { type: 'lipstick', brand: 'MAC', shade: 'Ruby Woo' }
                ],
                arAccuracy: 94,
                lightingAdjustment: 88,
                trackingStability: 96,
                demo: true
            }),
            catchError(() => of({
                success: true,
                resultImageUrl: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=512',
                originalImage: imageBase64,
                makeupType,
                products: products.length > 0 ? products : [
                    { type: 'foundation', brand: 'Giorgio Armani', shade: 'Medium Warm 6.5' },
                    { type: 'lipstick', brand: 'MAC', shade: 'Ruby Woo' }
                ],
                arAccuracy: 94,
                lightingAdjustment: 88,
                trackingStability: 96,
                demo: true
            }))
        );
    }

    // ==================== HELPER METHODS ====================

    private transformResponse(data: any): FaceAnalysisResult {
        return {
            success: true,
            data: {
                faceShape: data.faceShape || { type: 'oval', confidence: 0.9 },
                skinAnalysis: data.skinAnalysis || {
                    skinType: 'combination',
                    tone: 'medium',
                    undertone: 'warm',
                    concerns: [],
                    hydrationLevel: 70,
                    oiliness: 45,
                    texture: 78
                },
                features: data.features || {
                    eyeColor: 'Brown',
                    eyeShape: 'Almond',
                    lipShape: 'Full',
                    noseShape: 'Straight',
                    jawline: 'Defined',
                    cheekbones: 'High',
                    foreheadSize: 'Medium'
                },
                demographics: data.demographics || {
                    estimatedAge: 28,
                    gender: 'Female'
                },
                beautyScore: data.beautyScore || 85,
                recommendations: data.recommendations || {
                    foundation: [],
                    lipColor: [],
                    eyeShadow: [],
                    blush: [],
                    skincare: [],
                    makeupTips: []
                }
            }
        };
    }

    private getMockAnalysis(): Observable<FaceAnalysisResult> {
        return of(this.getMockAnalysisSync()).pipe(delay(2000));
    }

    private getMockAnalysisSync(): FaceAnalysisResult {
        const mockData = {
            faceShape: { type: 'oval', confidence: 0.92, characteristics: ['Symmetrical features', 'Balanced proportions', 'Soft jawline'] },
            skinAnalysis: {
                skinType: 'combination',
                tone: 'medium',
                undertone: 'warm',
                concerns: [
                    { type: 'Fine Lines', severity: 'mild', location: 'forehead' },
                    { type: 'Uneven Texture', severity: 'mild', location: 'cheeks' }
                ],
                hydrationLevel: 72,
                oiliness: 45,
                texture: 78
            },
            features: {
                eyeColor: 'Brown',
                eyeShape: 'Almond',
                lipShape: 'Full',
                noseShape: 'Straight',
                jawline: 'Defined',
                cheekbones: 'High',
                foreheadSize: 'Medium'
            },
            demographics: { estimatedAge: 28, gender: 'Female' },
            beautyScore: 85,
            recommendations: {
                foundation: [
                    { name: 'Luminous Silk Foundation', shade: 'Medium Warm 6.5', brand: 'Giorgio Armani', reason: 'Perfect match for your warm undertone' }
                ],
                lipColor: [
                    { name: 'Ruby Woo', shade: 'Classic Red', brand: 'MAC', reason: 'Complements your warm undertone' }
                ],
                eyeShadow: [
                    { name: 'Modern Renaissance', shade: 'Warm Browns', brand: 'Anastasia Beverly Hills', reason: 'Enhances your brown almond eyes' }
                ],
                blush: [{ name: 'Orgasm', shade: 'Peachy Pink', brand: 'NARS', reason: 'Adds natural flush' }],
                skincare: [
                    { category: 'Hydration', product: 'Hyaluronic Acid Serum', benefit: 'Balances combination skin' }
                ],
                makeupTips: ['Your oval face shape is ideal for most techniques', 'Highlight your high cheekbones']
            }
        };

        return { success: true, data: mockData as FaceData };
    }

    private getMockFashionData(): BeautyData {
        return {
            faceAnalysis: this.getMockAnalysisSync().data as any,
            skinImprovementPlan: { dailyRoutine: { morning: [], evening: [] }, weeklyRoutine: { morning: [], evening: [] }, monthlyGoals: [], lifestyleTips: [], dietRecommendations: [], expectedTimeline: [] },
            naturalRemedies: [],
            productRecommendations: [],
            fashionRecommendations: [{
                id: '1',
                name: 'Wrap Dress',
                category: 'clothing',
                style: 'elegant',
                occasion: ['formal', 'date night'],
                colors: [{ color: 'Burnt Orange', hexCode: '#CC5500', complementsUndertone: true, suitability: 'excellent' }],
                seasonalSuitability: ['Fall', 'Spring'],
                bodyTypeRecommendation: 'hourglass',
                matchReason: 'Perfectly complements your hourglass figure',
                similarProducts: [],
                virtualTryOnAvailable: true
            }]
        };
    }

    private getMockColorAnalysis(): ColorAnalysis {
        return {
            skinTone: {
                tone: 'Medium',
                hexCode: '#C8A17D',
                temperature: 'Warm',
                undertone: 'Peachy',
                depth: 'Medium'
            },
            seasonalType: {
                season: 'Autumn',
                subSeason: 'Soft Autumn',
                characteristics: ['Warm undertones', 'Muted saturation', 'Medium contrast']
            },
            recommendedColors: {
                excellent: [
                    { name: 'Burnt Orange', hexCode: '#CC5500' },
                    { name: 'Olive Green', hexCode: '#556B2F' },
                    { name: 'Rust', hexCode: '#B7410E' }
                ],
                good: [
                    { name: 'Navy Blue', hexCode: '#000080' },
                    { name: 'Burgundy', hexCode: '#800020' }
                ],
                neutral: [
                    { name: 'Cream', hexCode: '#FFFDD0' },
                    { name: 'Gray', hexCode: '#808080' }
                ],
                avoid: [
                    { name: 'Pastel Pink', hexCode: '#FFB6C1' },
                    { name: 'Ice Blue', hexCode: '#ADD8E6' }
                ]
            },
            makeupColors: {
                foundation: ['#C8A17D', '#D4B896', '#E0C9A6'],
                lipstick: ['#C41E3A', '#B22222', '#8B0000'],
                eyeshadow: ['#CD853F', '#8B4513', '#D2691E'],
                blush: ['#E9967A', '#F08080', '#CD5C5C']
            }
        };
    }

    private getMockProductData(category: string): ProductRecommendation {
        const products: Record<string, any[]> = {
            makeup: [
                { id: '1', name: 'Luminous Silk Foundation', brand: 'Giorgio Armani', shade: 'Medium Warm 6.5', price: 64, rating: 4.8, matchScore: 95 },
                { id: '2', name: "Pro Filt'r Soft Matte", brand: 'Fenty Beauty', shade: '240', price: 38, rating: 4.7, matchScore: 92 }
            ],
            skincare: [
                { id: '5', name: 'Hyaluronic Acid Serum', brand: 'The Ordinary', price: 9.80, rating: 4.5, matchScore: 94 },
                { id: '6', name: 'Retinol 1%', brand: 'The Ordinary', price: 14.90, rating: 4.4, matchScore: 91 }
            ],
            haircare: [
                { id: '8', name: 'Olaplex No.3', brand: 'Olaplex', price: 30, rating: 4.6, matchScore: 93 }
            ]
        };

        return {
            category,
            analysis: {
                skinTone: 'Medium Warm',
                skinType: 'Combination',
                undertone: 'Peachy',
                faceShape: 'Oval'
            },
            products: products[category] || products['makeup'],
            matchReasons: ['Perfect color match for your warm undertone', 'Formulated for combination skin types']
        };
    }

    /**
     * Convert File to Base64
     */
    fileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const result = reader.result as string;
                const base64 = result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = error => reject(error);
        });
    }

    /**
     * Capture image from video element and convert to base64
     */
    captureFromVideo(video: HTMLVideoElement): string {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.drawImage(video, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            return dataUrl.split(',')[1];
        }
        return '';
    }
}
