export interface FaceAnalysisResult {
    success: boolean;
    data?: FaceData;
    error?: string;
}

export interface FaceData {
    faceShape: FaceShape;
    skinAnalysis: SkinAnalysis;
    features: FacialFeatures;
    demographics: Demographics;
    beautyScore: number;
    recommendations: Recommendations;
}

export interface FaceShape {
    type: 'oval' | 'round' | 'square' | 'heart' | 'oblong' | 'diamond';
    confidence: number;
}

export interface SkinAnalysis {
    skinType: 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';
    tone: string;
    undertone: 'warm' | 'cool' | 'neutral';
    concerns: SkinConcern[];
    hydrationLevel: number;
    oiliness: number;
    texture: number;
}

export interface SkinConcern {
    type: string;
    severity: 'mild' | 'moderate' | 'severe';
    location: string;
}

export interface FacialFeatures {
    eyeColor: string;
    eyeShape: string;
    lipShape: string;
    noseShape: string;
    jawline: string;
    cheekbones: string;
    foreheadSize: string;
}

export interface Demographics {
    estimatedAge: number;
    gender: string;
}

export interface Recommendations {
    foundation: ProductRecommendation[];
    lipColor: ProductRecommendation[];
    eyeShadow: ProductRecommendation[];
    blush: ProductRecommendation[];
    skincare: SkincareRecommendation[];
    makeupTips: string[];
}

export interface ProductRecommendation {
    name: string;
    shade: string;
    brand?: string;
    reason: string;
}

export interface SkincareRecommendation {
    category: string;
    product: string;
    benefit: string;
}

export interface AnalysisRequest {
    image: string; // Base64 encoded image
    analysisOptions?: AnalysisOptions;
}

export interface AnalysisOptions {
    includeSkinAnalysis?: boolean;
    includeFeatureAnalysis?: boolean;
    includeRecommendations?: boolean;
    includeAgeEstimation?: boolean;
}
