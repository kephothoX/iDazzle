/**
 * Shared Environment Constants
 * 
 * This file provides environment configuration that can be used by:
 * - Angular services via APP_ENVIRONMENT injection token
 * - Server-side code (server.ts) via direct import
 * 
 * Angular doesn't natively use .env files, so we define all configuration here.
 * For production, you can replace these values with your production API keys.
 * 
 * IMPORTANT: Replace '*' placeholders with your actual API keys before running the app.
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

/**
 * Development/Default Configuration
 * 
 * These values are used when no environment variables are provided.
 * Replace the '*' placeholders with your own API keys for development.
 */
export const environmentConfig: EnvironmentConfig = {
    production: false,
    backendUrl: 'http://localhost:4200',

    // YouCam API Configuration
    // Get your API key at: https://yce.makeupar.com/
    youcamApiUrl: 'https://yce.makeupar.com/ai-api/',
    youcamApiKey: '********************',

    // Nano Banana API Configuration (Image Generation)
    // Get your API key at: https://nanobanana.com/
    nanoBananaApiUrl: 'https://api.nanobanana.com/v1/images',
    nanoBananaApiKey: '********************',

    // Google Gemini API Configuration
    // Get your API key at: https://aistudio.google.com/
    geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    geminiApiKey: '********************',

    // Sanity CMS Configuration
    // Get your project ID at: https://www.sanity.io/
    sanity_project_id: '**********',
    sanity_dataset: 'production',
    sanity_api_version: 'v2',

    // Server Port
    port: 4200
};

/**
 * Production Configuration
 * 
 * Replace these values with your production API keys and URLs.
 * In a real production environment, you might want to use a more secure
 * approach like fetching configuration from a secure endpoint.
 */
export const productionConfig: EnvironmentConfig = {
    production: true,
    backendUrl: 'https://your-production-domain.com',

    youcamApiUrl: 'https://yce.makeupar.com/ai-api/',
    youcamApiKey: '********************',

    nanoBananaApiUrl: 'https://api.nanobanana.com/v1/images',
    nanoBananaApiKey: '********************',

    geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    geminiApiKey: '********************',

    sanity_project_id: '**********',
    sanity_dataset: 'production',
    sanity_api_version: 'v2',

    port: 4000
};

/**
 * Get the current environment configuration
 * 
 * This function returns the appropriate configuration based on the
 * production flag. You can modify this to detect environment in other ways.
 */
export function getEnvironmentConfig(): EnvironmentConfig {
    // Check if we're in production mode
    // In a real app, you might use a build-time variable or other detection
    const isProduction = false; // Set to true for production builds

    return isProduction ? productionConfig : environmentConfig;
}

/**
 * Export individual values for convenience
 */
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
