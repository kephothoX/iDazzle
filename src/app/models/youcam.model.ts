// Extended Beauty and Fashion Models for YouCam API Integration

// ==================== FASHION RECOMMENDATIONS ====================

export interface FashionRecommendation {
    id: string;
    name: string;
    category: 'clothing' | 'accessories' | 'footwear' | 'jewelry' | 'bags';
    style: string;
    occasion: string[];
    colors: ColorRecommendation[];
    seasonalSuitability: string[];
    bodyTypeRecommendation: string;
    matchReason: string;
    similarProducts: FashionProduct[];
    virtualTryOnAvailable: boolean;
    virtualTryOnUrl?: string;
}

export interface FashionProduct {
    id: string;
    name: string;
    brand: string;
    price: number;
    currency: string;
    originalPrice?: number;
    discount?: number;
    sizes: string[];
    colors: string[];
    material: string;
    rating: number;
    reviews: number;
    imageUrl?: string;
    availability: ProductAvailability[];
    virtualTryOnAvailable: boolean;
}

export interface BodyTypeAnalysis {
    bodyType: 'hourglass' | 'pear' | 'apple' | 'rectangle' | 'inverted-triangle';
    confidence: number;
    measurements?: {
        bust: number;
        waist: number;
        hips: number;
        shoulders: number;
    };
    recommendations: BodyTypeRecommendation[];
}

export interface BodyTypeRecommendation {
    clothingStyles: string[];
    colors: string[];
    patterns: string[];
    avoid: string[];
    tips: string[];
}

// ==================== COLOR ANALYSIS ====================

export interface ColorAnalysis {
    skinTone: SkinTone;
    seasonalType: SeasonalType;
    recommendedColors: ColorPalette;
    makeupColors: MakeupColorPalette;
    hairColorRecommendations?: HairColorPalette;
    clothingPalettes?: SeasonalClothingPalette;
}

export interface SkinTone {
    tone: string;
    hexCode: string;
    temperature: 'Warm' | 'Cool' | 'Neutral';
    undertone: 'Peachy' | 'Rosy' | 'Golden' | 'Beige' | 'Olive' | 'Neutral';
    depth: 'Fair' | 'Light' | 'Medium' | 'Tan' | 'Deep' | 'Dark';
}

export interface SeasonalType {
    season: 'Spring' | 'Summer' | 'Autumn' | 'Winter';
    subSeason: string;
    characteristics: string[];
}

export interface ColorRecommendation {
    color: string;
    hexCode: string;
    complementsUndertone: boolean;
    suitability: 'excellent' | 'good' | 'neutral' | 'avoid';
}

export interface ColorPalette {
    excellent: ColorSwatch[];
    good: ColorSwatch[];
    neutral: ColorSwatch[];
    avoid: ColorSwatch[];
}

export interface ColorSwatch {
    name: string;
    hexCode: string;
    category?: string;
}

export interface MakeupColorPalette {
    foundation: string[];
    lipstick: string[];
    eyeshadow: string[];
    blush: string[];
    eyeliner?: string[];
    nailPolish?: string[];
}

export interface HairColorPalette {
    natural: string[];
    enhanced: string[];
    highlights?: string[];
    balayage?: string[];
}

export interface SeasonalClothingPalette {
    casual: ColorSwatch[];
    formal: ColorSwatch[];
    evening: ColorSwatch[];
    work: ColorSwatch[];
}

// ==================== PRODUCT MATCHING ====================

export interface ProductRecommendation {
    category: string;
    analysis: ProductAnalysis;
    products: MatchedProduct[];
    matchReasons: string[];
    alternatives?: MatchedProduct[];
}

export interface ProductAnalysis {
    skinTone: string;
    skinType: string;
    undertone: string;
    faceShape: string;
    eyeColor?: string;
    hairColor?: string;
}

export interface MatchedProduct {
    id: string;
    name: string;
    brand: string;
    category: string;
    shade?: string;
    price: number;
    currency: string;
    originalPrice?: number;
    discount?: number;
    rating: number;
    reviews: number;
    matchScore: number;
    imageUrl?: string;
    purchaseUrl?: string;
    keyIngredients?: string[];
    suitableFor?: {
        skinTypes: string[];
        undertones: string[];
        concerns: string[];
    };
}

// ==================== HAIR COLOR TRY-ON ====================

export interface HairColorResult {
    success: boolean;
    resultImageUrl?: string;
    originalImage: string;
    hairColor: string;
    intensity: number;
    fittingScore: number;
    styleMatch: number;
    colorMatch: number;
    demo?: boolean;
    suggestions?: string[];
}

export interface HairColorOption {
    id: string;
    name: string;
    hexCode: string;
    category: 'natural' | 'trendy' | 'vibrant' | 'pastel';
    skinToneMatch?: string[];
    eyeColorMatch?: string[];
}

// ==================== HAIRSTYLE TRY-ON ====================

export interface HairstyleResult {
    success: boolean;
    resultImageUrl?: string;
    originalImage: string;
    hairstyle: string;
    length: 'short' | 'medium' | 'long';
    fittingScore: number;
    styleMatch: number;
    faceShapeMatch: number;
    demo?: boolean;
    suggestions?: string[];
}

export interface HairstyleOption {
    id: string;
    name: string;
    category: 'straight' | 'wave' | 'curl' | 'bob' | 'bun' | 'braid' | 'ponytail';
    length: 'short' | 'medium' | 'long';
    faceShapeMatch?: string[];
    occasions?: string[];
    difficulty?: 'easy' | 'medium' | 'hard';
}

// ==================== FILTER EFFECTS ====================

export interface FilterResult {
    success: boolean;
    resultImageUrl?: string;
    originalImage: string;
    filterType: string;
    filterIntensity: number;
    enhancement?: FilterEnhancement;
    demo?: boolean;
}

export interface FilterEnhancement {
    skinSmoothing: number;
    brightness: number;
    contrast: number;
    saturation: number;
    sharpness?: number;
    blur?: number;
    warmth?: number;
}

export interface FilterOption {
    id: string;
    name: string;
    category: 'beauty' | 'glam' | 'natural' | 'vintage' | 'artistic' | 'bw';
    previewUrl?: string;
    defaultIntensity: number;
}

// ==================== FACE ENHANCEMENT ====================

export interface EnhanceResult {
    success: boolean;
    resultImageUrl?: string;
    originalImage: string;
    enhancements: EnhancementSettings;
    processingTime: string;
    quality: 'low' | 'medium' | 'high';
    demo?: boolean;
}

export interface EnhancementSettings {
    smoothSkin?: number;
    brightenEyes?: number;
    enhanceCheeks?: number;
    slimFace?: number;
    whitenTeeth?: number;
    removeBlemishes?: number;
    enhanceLips?: number;
    contouring?: number;
    highlighting?: number;
}

// ==================== AR MAKEUP ====================

export interface ARMakeupResult {
    success: boolean;
    resultImageUrl?: string;
    name?: string;
    originalImage: string;
    makeupType: string;
    products: ARMakeupProduct[];
    arAccuracy: number;
    lightingAdjustment: number;
    trackingStability: number;
    demo?: boolean;
}

export interface ARMakeupProduct {
    type: 'foundation' | 'concealer' | 'powder' | 'blush' | 'bronzer' | 'highlighter' | 'eyeshadow' | 'eyeliner' | 'mascara' | 'lipstick' | 'lipgloss' | 'brow';
    brand: string;
    shade: string;
    hexCode?: string;
    appliedIntensity: number;
}

export interface ARMakeupType {
    id: string;
    name: string;
    category: 'natural' | 'glam' | 'smoky' | 'catEye' | 'nude' | 'bold' | 'vintage' | 'bridal';
    description: string;
    products: ARMakeupProduct[];
    difficulty: 'easy' | 'medium' | 'hard';
    duration: string;
}

// ==================== VIRTUAL TRY-ON ====================

export interface VirtualTryOnResult {
    success: boolean;
    resultImageUrl?: string;
    productId: string;
    fittingScore: number;
    styleMatch: number;
    colorMatch: number;
    suggestions: string[];
    demo?: boolean;
}

export interface VirtualTryOnRequest {
    userImage: string;
    productImage?: string;
    productType: 'makeup' | 'hair' | 'accessories' | 'glasses' | 'jewelry' | 'clothing';
    productColor?: string;
    productStyle?: string;
}

// ==================== BEAUTY SCORE ====================

export interface BeautyScoreResult {
    success: boolean;
    score: number;
    breakdown: BeautyScoreBreakdown;
    comparison?: {
        averageScore: number;
        percentile: number;
        trend: 'improving' | 'stable' | 'declining';
    };
    demo?: boolean;
}

export interface BeautyScoreBreakdown {
    symmetry: number;
    skinHealth: number;
    features: number;
    proportions: number;
    overall: number;
}

export interface SkinHealthScore {
    hydration: number;
    oilBalance: number;
    texture: number;
    elasticity: number;
    clarity: number;
    poreHealth: number;
}

// ==================== UTILITY INTERFACES ====================

export interface ProductAvailability {
    storeName: string;
    storeType: 'online' | 'physical' | 'both';
    location?: StoreLocation;
    url?: string;
    price: number;
    currency: string;
    inStock: boolean;
    deliveryOptions?: DeliveryOption[];
}

export interface StoreLocation {
    name: string;
    address: string;
    city: string;
    country: string;
    latitude?: number;
    longitude?: number;
    distance?: number;
    distanceUnit?: 'km' | 'mi';
    openingHours?: string;
    phone?: string;
}

export interface DeliveryOption {
    type: 'standard' | 'express' | 'same-day' | 'pickup';
    estimatedDays: string;
    cost: number;
    freeAbove?: number;
}

// ==================== API RESPONSE INTERFACES ====================

export interface YouCamAPIResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    requestId?: string;
    demo?: boolean;
    timestamp?: string;
}

export interface AnalysisProgress {
    stage: 'uploading' | 'analyzing' | 'processing' | 'complete';
    progress: number;
    message: string;
    estimatedTimeRemaining?: number;
}

// ==================== COMMON TYPES ====================

export type MakeupCategory =
    | 'foundation'
    | 'concealer'
    | 'powder'
    | 'blush'
    | 'bronzer'
    | 'highlighter'
    | 'eyeshadow'
    | 'eyeliner'
    | 'mascara'
    | 'lipstick'
    | 'lipgloss'
    | 'brow';

export type FilterCategory =
    | 'beauty'
    | 'glam'
    | 'glow'
    | 'soft'
    | 'natural'
    | 'vintage'
    | 'bright'
    | 'artistic'
    | 'bw';

export type HairColorCategory =
    | 'natural'
    | 'trendy'
    | 'vibrant'
    | 'pastel'
    | 'balayage'
    | 'highlights';

export type HairstyleCategory =
    | 'straight'
    | 'wave'
    | 'curl'
    | 'bob'
    | 'bun'
    | 'braid'
    | 'ponytail'
    | 'pixie'
    | 'layers';

export type BodyType =
    | 'hourglass'
    | 'pear'
    | 'apple'
    | 'rectangle'
    | 'inverted-triangle';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
