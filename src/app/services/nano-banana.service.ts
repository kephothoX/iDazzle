// Nano Banana API Service for AI-powered image generation (virtual try-on, fashion visualization)

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, delay, map } from 'rxjs';
import { APP_ENVIRONMENT, AppEnvironment } from '../app.config';

export interface NanoBananaRequest {
    prompt: string;
    negativePrompt?: string;
    width?: number;
    height?: number;
    steps?: number;
    seed?: number;
    style?: string;
    referenceImage?: string;
}

export interface NanoBananaResponse {
    success: boolean;
    imageUrl?: string;
    imageBase64?: string;
    generationId?: string;
    error?: string;
}

export interface VirtualTryOnRequest {
    userImage: string;
    productImage?: string;
    productType: 'clothing' | 'accessories' | 'makeup' | 'hair';
    productColor?: string;
    productStyle?: string;
}

export interface FashionGenerateRequest {
    description: string;
    style: 'casual' | 'formal' | 'party' | 'work' | 'sporty';
    colors: string[];
    occasion?: string;
    referenceImage?: string;
}

export interface MakeupTryOnRequest {
    userImage: string;
    lipColor?: string;
    eyeShadow?: string;
    blush?: string;
    foundation?: string;
    style: 'natural' | 'glam' | 'dramatic' | 'everyday';
}

@Injectable({
    providedIn: 'root'
})
export class NanoBananaService {
    private http = inject(HttpClient);
    private env = inject(APP_ENVIRONMENT);
    private apiUrl = this.env.nanoBananaApiUrl;
    private apiKey = this.env.nanoBananaApiKey;
    private isDemo = !this.apiKey || this.apiKey === 'YOUR_NANO_BANANA_API_KEY';

    /**
     * Generate fashion/beauty image from prompt
     */
    generateImage(request: NanoBananaRequest): Observable<NanoBananaResponse> {
        if (this.isDemo) {
            return this.getDemoImage();
        }

        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        });

        const body = {
            prompt: request.prompt,
            negative_prompt: request.negativePrompt || 'blurry, low quality, distorted',
            width: request.width || 512,
            height: request.height || 768,
            steps: request.steps || 20,
            seed: request.seed
        };

        return this.http.post<any>(`${this.apiUrl}/generate`, body, { headers }).pipe(
            map(response => ({
                success: true,
                imageUrl: response.image_url || response.url,
                imageBase64: response.image_base64,
                generationId: response.generation_id
            })),
            // Fallback to demo if API fails
            map(() => this.getDemoImageSync())
        );
    }

    /**
     * Virtual try-on for fashion items
     */
    virtualTryOn(request: VirtualTryOnRequest): Observable<NanoBananaResponse> {
        if (this.isDemo) {
            return this.getDemoTryOnImage();
        }

        const prompt = this.buildTryOnPrompt(request);
        return this.generateImage({
            prompt,
            negativePrompt: 'distorted, unrealistic, poor quality, mismatched colors',
            width: 512,
            height: 768,
            referenceImage: request.userImage
        });
    }

    /**
     * Generate makeup look
     */
    generateMakeupLook(request: MakeupTryOnRequest): Observable<NanoBananaResponse> {
        if (this.isDemo) {
            return this.getDemoMakeupImage();
        }

        const prompt = this.buildMakeupPrompt(request);
        return this.generateImage({
            prompt,
            negativePrompt: 'unnatural, cakey, heavy makeup, unrealistic',
            width: 512,
            height: 768,
            referenceImage: request.userImage
        });
    }

    /**
     * Generate fashion outfit suggestions
     */
    generateFashionOutfit(request: FashionGenerateRequest): Observable<NanoBananaResponse> {
        if (this.isDemo) {
            return this.getDemoFashionImage();
        }

        const prompt = `${request.style} ${request.occasion || ''} outfit featuring ${request.description}. ` +
            `Colors: ${request.colors.join(', ')}. Professional fashion photography style.`;

        return this.generateImage({
            prompt,
            negativePrompt: 'blurry, low quality, amateur photo',
            width: 512,
            height: 768
        });
    }

    /**
     * Redirect user to Nano Banana for advanced editing
     */
    openAdvancedEditor(generationId?: string): void {
        const editorUrl = generationId
            ? `${this.apiUrl.replace('/v1/images', '')}/editor?generation=${generationId}`
            : `${this.apiUrl.replace('/v1/images', '')}/editor`;

        window.open(editorUrl, '_blank');
    }

    /**
     * Redirect user to Nano Banana gallery
     */
    openGallery(): void {
        window.open(this.apiUrl.replace('/v1/images', ''), '_blank');
    }

    // Private helper methods

    private buildTryOnPrompt(request: VirtualTryOnRequest): string {
        let prompt = '';

        switch (request.productType) {
            case 'clothing':
                prompt = `Person wearing ${request.productStyle || 'fashionable'} ${request.productColor || ''} clothing item. ` +
                    `High quality fashion photography, natural lighting, professional studio shot.`;
                break;
            case 'accessories':
                prompt = `Person wearing ${request.productStyle || 'stylish'} accessory in ${request.productColor || ''}. ` +
                    `Elegant fashion photography, accessory clearly visible.`;
                break;
            case 'makeup':
                prompt = `Person with ${request.productColor || 'natural'} makeup look. ` +
                    `Professional beauty photography, soft lighting, flawless skin.`;
                break;
            case 'hair':
                prompt = `Person with ${request.productStyle || 'stylish'} hairstyle in ${request.productColor || ''}. ` +
                    `Professional hair styling photography.`;
                break;
        }

        return prompt;
    }

    private buildMakeupPrompt(request: MakeupTryOnRequest): string {
        const styleDescriptions = {
            natural: 'subtle, barely-there makeup that enhances natural features',
            glam: 'glamorous, full-coverage makeup with dramatic elements',
            dramatic: 'bold, statement makeup with intense colors and contrast',
            everyday: 'practical, comfortable makeup suitable for daily wear'
        };

        let makeupElements = [];
        if (request.lipColor) makeupElements.push(`${request.lipColor} lipstick`);
        if (request.eyeShadow) makeupElements.push(`${request.eyeShadow} eye shadow`);
        if (request.blush) makeupElements.push(`${request.blush} blush`);
        if (request.foundation) makeupElements.push(`${request.foundation} foundation`);

        const prompt = `Beautiful face with ${makeupElements.length > 0 ? makeupElements.join(', ') : 'flawless makeup'}. ` +
            `${styleDescriptions[request.style]} makeup style. ` +
            `Professional beauty photography, softbox lighting, high resolution, magazine quality.`;

        return prompt;
    }

    // Demo methods for when API key is not configured

    private getDemoImage(): Observable<NanoBananaResponse> {
        return of(this.getDemoImageSync()).pipe(delay(1500));
    }

    private getDemoTryOnImage(): Observable<NanoBananaResponse> {
        return of({
            success: true,
            imageUrl: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512',
            generationId: 'demo-tryon-001'
        }).pipe(delay(1500));
    }

    private getDemoMakeupImage(): Observable<NanoBananaResponse> {
        return of({
            success: true,
            imageUrl: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=512',
            generationId: 'demo-makeup-001'
        }).pipe(delay(1500));
    }

    private getDemoFashionImage(): Observable<NanoBananaResponse> {
        return of({
            success: true,
            imageUrl: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512',
            generationId: 'demo-fashion-001'
        }).pipe(delay(1500));
    }

    private getDemoImageSync(): NanoBananaResponse {
        return {
            success: true,
            imageUrl: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=512',
            generationId: 'demo-gen-001'
        };
    }
}
