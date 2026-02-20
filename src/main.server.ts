/**
 * IDazzle SSR Server - Angular SSR with YouCam API Routes
 * Combined server for both Angular pages and API endpoints
 */

import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr/node';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Bootstrap function for Angular SSR
const bootstrapAngular = () => bootstrapApplication(AppComponent, config);

// The Express app is exported for serverless functions
export function app(): express.Express {
    const server = express();
    const serverDistFolder = dirname(fileURLToPath(import.meta.url));
    const browserDistFolder = resolve(serverDistFolder, '../browser');
    const indexHtml = join(serverDistFolder, 'index.server.html');

    // Middleware to parse JSON bodies (required for base64 images)
    server.use(express.json({ limit: '50mb' }));

    const commonEngine = new CommonEngine();

    server.set('view engine', 'html');
    server.set('views', browserDistFolder);

    // Serve static files from /browser
    server.get('*.*', express.static(browserDistFolder, {
        maxAge: '1y'
    }));

    // ==================== YOUCAM API ROUTES ====================

    // Health check
    server.get('/health', (req: express.Request, res: express.Response) => {
        res.json({
            success: true,
            status: 'healthy',
            timestamp: new Date().toISOString(),
            version: '2.0.0',
            services: {
                youcam: !!process.env['YOUCAM_API_KEY']
            }
        });
    });

    // API info
    server.get('/api', (req: express.Request, res: express.Response) => {
        res.json({
            success: true,
            message: 'IDazzle Beauty API',
            version: '2.0.0',
            endpoints: {
                health: 'GET /health',
                youcam: {
                    faceAnalysis: 'POST /api/youcam/face-analysis',
                    skinAnalysis: 'POST /api/youcam/skin-analysis',
                    makeupRecommendations: 'POST /api/youcam/makeup-recommendations',
                    virtualTryOn: 'POST /api/youcam/virtual-try-on',
                    beautyScore: 'POST /api/youcam/beauty-score',
                    hairColorTryOn: 'POST /api/youcam/hair-color-try-on',
                    hairstyleTryOn: 'POST /api/youcam/hairstyle-try-on',
                    applyFilter: 'POST /api/youcam/apply-filter',
                    fashionRecommendations: 'POST /api/youcam/fashion-recommendations',
                    colorAnalysis: 'POST /api/youcam/color-analysis',
                    productMatching: 'POST /api/youcam/product-matching',
                    faceEnhance: 'POST /api/youcam/face-enhance',
                    arMakeup: 'POST /api/youcam/ar-makeup'
                }
            }
        });
    });

    // Mock YouCam API responses for demo
    async function callYouCamAPI(endpoint: string, data: any, apiKey: string): Promise<any> {
        // If real API key exists, call the actual API
        if (apiKey && apiKey.startsWith('sk-')) {
            try {
                const response = await fetch('https://yce.makeupar.com/ai-api/v1/' + endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`
                    },
                    body: JSON.stringify(data)
                });
                return await response.json();
            } catch (error) {
                console.log('YouCam API call failed, using demo data');
            }
        }

        // Demo responses
        const mockResponses: Record<string, any> = {
            'face-analysis': {
                success: true,
                data: {
                    faceShape: 'oval',
                    faceProportions: {
                        foreheadWidth: 0.45,
                        faceLength: 0.55,
                        jawWidth: 0.35,
                        cheekboneWidth: 0.48
                    },
                    features: {
                        eyes: { distance: 0.35, size: 'medium', shape: 'almond' },
                        nose: { length: 'medium', width: 'narrow', shape: 'straight' },
                        lips: { fullness: 'medium', shape: 'natural' },
                        eyebrows: { thickness: 'medium', shape: 'arched' }
                    },
                    skinAnalysis: {
                        skinType: 'combination',
                        skinTone: 'medium',
                        undertones: 'warm',
                        concerns: ['dryness', 'minor acne scars']
                    }
                },
                demo: true
            },
            'skin-analysis': {
                success: true,
                data: {
                    skinType: 'combination',
                    skinTone: 'medium',
                    hydration: 65,
                    elasticity: 78,
                    pigmentation: '均匀',
                    concerns: [
                        { type: 'dryness', severity: 3 },
                        { type: 'fine lines', severity: 2 }
                    ],
                    recommendations: {
                        skincare: ['保湿霜', '精华液', '防晒霜'],
                        ingredients: ['透明质酸', '维生素C', '烟酰胺']
                    }
                },
                demo: true
            },
            'makeup-recommendations': {
                success: true,
                data: {
                    skinTone: 'medium warm',
                    undertone: 'peach',
                    season: 'spring',
                    recommended: {
                        foundation: { shade: 'Medium Warm', coverage: 'medium' },
                        blush: ['#E8A598', '#D4786A'],
                        lipstick: ['#C75B5B', '#8B4513', '#D2691E'],
                        eyeshadow: ['#8B6914', '#DAA520', '#B8860B']
                    }
                },
                demo: true
            },
            'beauty-score': {
                success: true,
                data: {
                    overallScore: 87,
                    symmetry: 92,
                    proportion: 85,
                    skinQuality: 88,
                    facialFeatures: 83,
                    breakdown: {
                        eyes: 90,
                        nose: 85,
                        lips: 82,
                        jawline: 88
                    }
                },
                demo: true
            },
            'hair-color-try-on': {
                success: true,
                data: {
                    originalHairColor: 'black',
                    tryOnColors: data.hairColor || '#8B4513',
                    style: 'natural'
                },
                demo: true
            },
            'hairstyle-try-on': {
                success: true,
                data: {
                    faceShape: 'oval',
                    recommendedHairstyles: [
                        { name: 'Long Layers', length: 'long', texture: 'wavy' },
                        { name: 'Bob Cut', length: 'short', texture: 'straight' }
                    ]
                },
                demo: true
            },
            'apply-filter': {
                success: true,
                data: {
                    filterName: data.filter || 'natural',
                    intensity: data.intensity || 70
                },
                demo: true
            },
            'fashion-recommendations': {
                success: true,
                data: {
                    bodyType: 'hourglass',
                    faceShape: 'oval',
                    recommendations: {
                        clothing: [
                            { category: 'Dresses', styles: ['Wrap Dress', 'A-Line'], colors: ['#2C3E50', '#E74C3C'] }
                        ],
                        accessories: [
                            { category: 'Jewelry', types: ['Statement Necklaces'], metals: ['Gold'] }
                        ]
                    }
                },
                demo: true
            },
            'color-analysis': {
                success: true,
                data: {
                    seasonalType: 'Spring',
                    colorPalette: {
                        spring: [
                            { name: 'Coral', hexCode: '#FF7F50' },
                            { name: 'Turquoise', hexCode: '#40E0D0' },
                            { name: 'Warm Pink', hexCode: '#FF69B4' }
                        ],
                        summer: [
                            { name: 'Lavender', hexCode: '#E6E6FA' },
                            { name: 'Soft Blue', hexCode: '#87CEEB' }
                        ],
                        autumn: [
                            { name: 'Olive', hexCode: '#808000' },
                            { name: 'Burgundy', hexCode: '#800020' }
                        ]
                    }
                },
                demo: true
            },
            'product-matching': {
                success: true,
                data: {
                    category: data.category || 'makeup',
                    analysis: {
                        skinTone: 'Medium Warm',
                        skinType: 'Combination',
                        undertone: 'Peachy',
                        faceShape: 'Oval'
                    },
                    products: [
                        { id: '1', name: 'Luminous Silk Foundation', brand: 'Giorgio Armani', shade: 'Medium Warm 6.5', price: 64, rating: 4.8, matchScore: 95 },
                        { id: '2', name: "Pro Filt'r Soft Matte", brand: 'Fenty Beauty', shade: '240', price: 38, rating: 4.7, matchScore: 92 }
                    ]
                },
                demo: true
            }
        };

        return mockResponses[endpoint] || { success: true, data: { demo: true, endpoint }, demo: true };
    }

    // Face Analysis
    server.post('/api/youcam/face-analysis', async (req, res) => {
        try {
            const { image, options } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('face-analysis', { image, options }, apiKey);

            res.json(result);
        } catch (error: any) {
            console.error('Face analysis error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
        }
    });

    // Skin Analysis
    server.post('/api/youcam/skin-analysis', async (req, res) => {
        try {
            const { image } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('skin-analysis', { image }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Skin analysis error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Makeup Recommendations
    server.post('/api/youcam/makeup-recommendations', async (req, res) => {
        try {
            const { image } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('makeup-recommendations', { image }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Makeup recommendations error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Virtual Try-On
    server.post('/api/youcam/virtual-try-on', async (req, res) => {
        try {
            const { image, productImage, productType } = req.body;

            if (!image || !productImage) {
                res.status(400).json({ success: false, error: 'Image and productImage are required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('virtual-try-on', { image, productImage, productType }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Virtual try-on error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Beauty Score
    server.post('/api/youcam/beauty-score', async (req, res) => {
        try {
            const { image } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('beauty-score', { image }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Beauty score error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Hair Color Try-On
    server.post('/api/youcam/hair-color-try-on', async (req, res) => {
        try {
            const { image, hairColor, intensity } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('hair-color-try-on', { image, hairColor, intensity }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Hair color try-on error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Hairstyle Try-On
    server.post('/api/youcam/hairstyle-try-on', async (req, res) => {
        try {
            const { image, hairstyle, length, texture } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('hairstyle-try-on', { image, hairstyle, length, texture }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Hairstyle try-on error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Apply Filter
    server.post('/api/youcam/apply-filter', async (req, res) => {
        try {
            const { image, filter, intensity } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('apply-filter', { image, filter, intensity }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Apply filter error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Fashion Recommendations
    server.post('/api/youcam/fashion-recommendations', async (req, res) => {
        try {
            const { image, style, preferences } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('fashion-recommendations', { image, style, preferences }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Fashion recommendations error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Color Analysis
    server.post('/api/youcam/color-analysis', async (req, res) => {
        try {
            const { image } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('color-analysis', { image }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Color analysis error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Product Matching
    server.post('/api/youcam/product-matching', async (req, res) => {
        try {
            const { image, category } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('product-matching', { image, category }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Product matching error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Face Enhance
    server.post('/api/youcam/face-enhance', async (req, res) => {
        try {
            const { image, enhancements } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('face-enhance', { image, enhancements }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('Face enhance error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // AR Makeup
    server.post('/api/youcam/ar-makeup', async (req, res) => {
        try {
            const { image, makeupStyle, intensity } = req.body;

            if (!image) {
                res.status(400).json({ success: false, error: 'Image is required' });
                return;
            }

            const apiKey = process.env.YOUCAM_API_KEY || '';
            const result = await callYouCamAPI('ar-makeup', { image, makeupStyle, intensity }, apiKey);

            res.json(result);
            return;
        } catch (error: any) {
            console.error('AR makeup error:', error);
            res.status(500).json({ success: false, error: 'Internal server error' });
            return;
        }
    });

    // Angular SSR fallback - all other routes
    server.get('*', (req: express.Request, res: express.Response) => {
        commonEngine.render({
            bootstrap: bootstrapAngular,
            documentFilePath: indexHtml,
            url: req.originalUrl,
            publicPath: browserDistFolder,
            providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl }]
        }).then(html => res.send(html)).catch(err => {
            console.error('SSR Error:', err);
            res.status(500).send('Server Error');
        });
    });

    return server;
}

export default bootstrapAngular;
