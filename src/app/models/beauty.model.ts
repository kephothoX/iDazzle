// Enhanced Beauty Analysis Models with External App/Website Links

export interface BeautyAnalysisResult {
    success: boolean;
    data?: BeautyData;
    error?: string;
}

export interface BeautyData {
    faceAnalysis: FaceAnalysis;
    skinImprovementPlan: SkinImprovementPlan;
    naturalRemedies: NaturalRemedy[];
    productRecommendations: EnhancedProduct[];
    fashionRecommendations: FashionRecommendation[];
}

export interface FaceAnalysis {
    faceShape: {
        type: 'oval' | 'round' | 'square' | 'heart' | 'oblong' | 'diamond';
        confidence: number;
        characteristics: string[];
    };
    skinAnalysis: {
        skinType: 'oily' | 'dry' | 'combination' | 'normal' | 'sensitive';
        tone: string;
        undertone: 'warm' | 'cool' | 'neutral';
        concerns: SkinConcern[];
        hydrationLevel: number;
        oiliness: number;
        texture: number;
        poreVisibility: 'minimal' | 'moderate' | 'visible';
        wrinkles: WrinkleAnalysis;
        pigmentation: PigmentationAnalysis;
        acne: AcneAnalysis;
    };
    features: {
        eyeColor: string;
        eyeShape: string;
        eyebrowShape: string;
        lipShape: string;
        noseShape: string;
        jawline: string;
        cheekbones: string;
        foreheadSize: string;
        facialSymmetry: number;
    };
    demographics: {
        estimatedAge: number;
        skinAge: number;
        gender: string;
    };
    beautyScore: number;
}

export interface SkinConcern {
    type: string;
    severity: 'mild' | 'moderate' | 'severe';
    location: string;
    improvementPotential: number;
}

export interface WrinkleAnalysis {
    foreheadLines: 'none' | 'fine' | 'moderate' | 'deep';
    crowsFeet: 'none' | 'fine' | 'moderate' | 'deep';
    nasolabialFolds: 'none' | 'fine' | 'moderate' | 'deep';
    overallScore: number;
}

export interface PigmentationAnalysis {
    darkSpots: number;
    evenness: number;
    redness: number;
    hyperpigmentation: boolean;
}

export interface AcneAnalysis {
    severity: 'none' | 'mild' | 'moderate' | 'severe';
    type: string[];
    affectedAreas: string[];
    scarring: boolean;
}

export interface SkinImprovementPlan {
    dailyRoutine: SkincareRoutine;
    weeklyRoutine: SkincareRoutine;
    monthlyGoals: SkinGoal[];
    lifestyleTips: LifestyleTip[];
    dietRecommendations: DietRecommendation[];
    expectedTimeline: TimelinePhase[];
}

export interface SkincareRoutine {
    morning: SkincareStep[];
    evening: SkincareStep[];
}

export interface SkincareStep {
    order: number;
    category: string;
    action: string;
    duration: string;
    purpose: string;
    keyIngredients: string[];
    productSuggestion: EnhancedProduct;
}

export interface SkinGoal {
    goal: string;
    currentState: string;
    targetState: string;
    timeframe: string;
    actions: string[];
    progress?: number;
}

export interface LifestyleTip {
    category: 'sleep' | 'stress' | 'exercise' | 'hydration' | 'sun protection' | 'diet';
    tip: string;
    impact: 'high' | 'medium' | 'low';
    explanation: string;
}

export interface DietRecommendation {
    category: string;
    foods: FoodItem[];
    benefits: string;
    frequency: string;
}

export interface FoodItem {
    name: string;
    nutrients: string[];
    skinBenefit: string;
}

export interface TimelinePhase {
    phase: number;
    duration: string;
    focus: string;
    expectedResults: string[];
    products: EnhancedProduct[];
}

export interface NaturalRemedy {
    id: string;
    name: string;
    targetConcern: string;
    ingredients: NaturalIngredient[];
    preparation: string;
    application: string;
    frequency: string;
    expectedResults: string;
    precautions: string[];
    rating: number;
    reviews: number;
    imageUrl?: string;
}

export interface NaturalIngredient {
    name: string;
    quantity: string;
    benefit: string;
    availability: 'easy' | 'moderate' | 'specialized';
    estimatedCost: string;
    alternatives?: string[];
}

export interface EnhancedProduct {
    id: string;
    name: string;
    brand: string;
    category: string;
    subcategory?: string;
    price: number;
    currency: string;
    originalPrice?: number;
    discount?: number;
    rating: number;
    reviews: number;
    description: string;
    keyIngredients: string[];
    suitableFor: {
        skinTypes: string[];
        concerns: string[];
        undertones?: string[];
    };
    usage: {
        instructions: string;
        frequency: string;
        amount: string;
    };
    availability: ProductAvailability[];
    imageUrl?: string;
    isCrueltyFree: boolean;
    isVegan: boolean;
    isOrganic: boolean;
}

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

export interface FashionRecommendation {
    id: string;
    name: string;
    category: 'clothing' | 'accessories' | 'footwear' | 'jewelry';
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

export interface ColorRecommendation {
    color: string;
    hexCode: string;
    complementsUndertone: boolean;
    suitability: 'excellent' | 'good' | 'neutral';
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

export interface VirtualTryOnResult {
    success: boolean;
    resultImageUrl?: string;
    productId: string;
    fittingScore: number;
    styleMatch: number;
    colorMatch: number;
    suggestions: string[];
}

// Popular beauty retail deep links configuration
export const STORE_DEEP_LINKS: Record<string, { appLink: string; webUrl: string; iosAppId?: string; androidPkg?: string }> = {
    'Sephora': {
        appLink: 'sephora://',
        webUrl: 'https://www.sephora.com',
        iosAppId: '1585784810',
        androidPkg: 'com.sephora'
    },
    'Ulta Beauty': {
        appLink: 'ulta://',
        webUrl: 'https://www.ulta.com',
        iosAppId: '1583981914',
        androidPkg: 'com.ulta'
    },
    'Amazon': {
        appLink: 'amazon://',
        webUrl: 'https://www.amazon.com',
        iosAppId: '297606951',
        androidPkg: 'com.amazon.mShop.android.shopping'
    },
    'Target': {
        appLink: 'target://',
        webUrl: 'https://www.target.com',
        iosAppId: '1599468974',
        androidPkg: 'com.target.ui'
    },
    'Walmart': {
        appLink: 'walmart://',
        webUrl: 'https://www.walmart.com',
        iosAppId: '338541227',
        androidPkg: 'com.walmart.android'
    },
    'CVS': {
        appLink: 'cvs://',
        webUrl: 'https://www.cvs.com',
        iosAppId: 'id601100828',
        androidPkg: 'com.cvs.launcher'
    },
    'Walgreens': {
        appLink: 'walgreens://',
        webUrl: 'https://www.walgreens.com',
        iosAppId: '1036404',
        androidPkg: 'com.walgreens'
    },
    'Glossier': {
        appLink: 'glossier://',
        webUrl: 'https://www.glossier.com'
    },
    'The Ordinary': {
        appLink: 'theordinary://',
        webUrl: 'https://www.theordinary.com',
        iosAppId: '1436636581',
        androidPkg: 'com.deciem'
    },
    'CeraVe': {
        appLink: 'cerave://',
        webUrl: 'https://www.cerave.com'
    },
    'MAC Cosmetics': {
        appLink: 'mac://',
        webUrl: 'https://www.maccosmetics.com',
        iosAppId: '416280447',
        androidPkg: 'com.maccosmetics'
    },
    'NYX': {
        appLink: 'nyx://',
        webUrl: 'https://www.nyxcosmetics.com'
    },
    'Maybelline': {
        appLink: 'maybelline://',
        webUrl: 'https://www.maybelline.com'
    },
    'L\'Oreal': {
        appLink: 'loreal://',
        webUrl: 'https://www.loreal.com'
    },
    'Revlon': {
        appLink: 'revlon://',
        webUrl: 'https://www.revlon.com'
    },
    'Estee Lauder': {
        appLink: 'esteelauder://',
        webUrl: 'https://www.esteelauder.com',
        iosAppId: '341429449',
        androidPkg: 'com.esteelauder.myel'
    },
    'Clinique': {
        appLink: 'clinique://',
        webUrl: 'https://www.clinique.com',
        iosAppId: '339047996',
        androidPkg: 'com.clinique'
    },
    'Kiehl\'s': {
        appLink: 'kiehls://',
        webUrl: 'https://www.kiehls.com',
        iosAppId: '980601029',
        androidPkg: 'com.kiehls'
    },
    'Fresh': {
        appLink: 'fresh://',
        webUrl: 'https://www.fresh.com',
        iosAppId: '468613009',
        androidPkg: 'com.freshbeauty'
    },
    'Drunk Elephant': {
        appLink: 'drunkelephant://',
        webUrl: 'https://www.drunkelephant.com',
        iosAppId: '1180610177',
        androidPkg: 'com.drunkelephant'
    },
    'Herbivore': {
        appLink: 'herbivore://',
        webUrl: 'https://www.herbivorebotanicals.com'
    },
    'Curology': {
        appLink: 'curology://',
        webUrl: 'https://www.curology.com',
        iosAppId: '1191324008',
        androidPkg: 'com.curology'
    },
    'Dermstore': {
        appLink: 'dermstore://',
        webUrl: 'https://www.dermstore.com'
    },
    'Beautylish': {
        appLink: 'beautylish://',
        webUrl: 'https://www.beautylish.com',
        iosAppId: '885320066',
        androidPkg: 'com.beautylish'
    },
    'Imvu': {
        appLink: 'imvu://',
        webUrl: 'https://www.imvu.com'
    },
    'YouCam': {
        appLink: 'youcam://',
        webUrl: 'https://www.youcam.com',
        iosAppId: '960799158',
        androidPkg: 'com.youcam'
    }
};
