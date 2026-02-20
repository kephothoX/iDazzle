/**
 * Environment Constants Template
 * 
 * Copy this file to 'environment.constants.ts' and fill in your API keys.
 * The actual environment.constants.ts file should NEVER be committed with real API keys.
 * 
 * How to get API keys:
 * 
 * 1. YouCam API: https://yce.makeupar.com/
 *    - Sign up for a developer account
 *    - Create a new application
 *    - Copy your API key
 * 
 * 2. Google Gemini API: https://aistudio.google.com/
 *    - Go to Google AI Studio
 *    - Create an API key
 *    - Copy your API key
 * 
 * 3. Nano Banana API: https://nanobanana.com/
 *    - Sign up for an account
 *    - Get your API key from the dashboard
 * 
 * 4. Sanity CMS: https://www.sanity.io/
 *    - Create a project
 *    - Copy your project ID from project settings
 */

export interface EnvironmentConfig {
    production: boolean;
    backendUrl: string;
    youcamApiUrl: string;
    youcamApiKey: string;
    nanoBananaApiUrl: string;
    nanoBananaApiKey: string;
    geminiApiUrl: string;
    geminiApiKey: string;
    sanity_project_id: string;
    sanity_dataset: string;
    sanity_api_version: string;
    port: number;
}

export const environmentConfig: EnvironmentConfig = {
    production: false,
    backendUrl: 'http://localhost:4200',

    // YouCam API Configuration
    youcamApiUrl: 'https://yce.makeupar.com/ai-api/',
    youcamApiKey: 'YOUR_YOUCAM_API_KEY_HERE',

    // Nano Banana API Configuration
    nanoBananaApiUrl: 'https://api.nanobanana.com/v1/images',
    nanoBananaApiKey: 'YOUR_NANO_BANANA_API_KEY_HERE',

    // Google Gemini API Configuration
    geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    geminiApiKey: 'YOUR_GEMINI_API_KEY_HERE',

    // Sanity CMS Configuration
    sanity_project_id: 'YOUR_SANITY_PROJECT_ID',
    sanity_dataset: 'production',
    sanity_api_version: 'v2',

    // Server Port
    port: 4200
};

export const productionConfig: EnvironmentConfig = {
    production: true,
    backendUrl: 'https://your-production-domain.com',

    youcamApiUrl: 'https://yce.makeupar.com/ai-api/',
    youcamApiKey: 'YOUR_PRODUCTION_YOUCAM_API_KEY',

    nanoBananaApiUrl: 'https://api.nanobanana.com/v1/images',
    nanoBananaApiKey: 'YOUR_PRODUCTION_NANO_BANANA_API_KEY',

    geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    geminiApiKey: 'YOUR_PRODUCTION_GEMINI_API_KEY',

    sanity_project_id: 'YOUR_SANITY_PROJECT_ID',
    sanity_dataset: 'production',
    sanity_api_version: 'v2',

    port: 4000
};

export function getEnvironmentConfig(): EnvironmentConfig {
    const isProduction = false;
    return isProduction ? productionConfig : environmentConfig;
}

export const {
    youcamApiUrl,
    youcamApiKey,
    nanoBananaApiUrl,
    nanoBananaApiKey,
    geminiApiUrl,
    geminiApiKey,
    sanity_project_id,
    sanity_dataset,
    sanity_api_version,
    port
} = environmentConfig;
