import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'analyze',
        loadComponent: () => import('./pages/analyze/analyze.component').then(m => m.AnalyzeComponent)
    },
    {
        path: 'results',
        loadComponent: () => import('./pages/results/results.component').then(m => m.ResultsComponent)
    },
    {
        path: 'skincare',
        loadComponent: () => import('./pages/skincare/skincare.component').then(m => m.SkincareComponent)
    },
    {
        path: 'fashion',
        loadComponent: () => import('./pages/fashion/fashion.component').then(m => m.FashionComponent)
    },
    {
        path: 'products',
        loadComponent: () => import('./pages/products/products.component').then(m => m.ProductsComponent)
    },
    {
        path: 'artists',
        loadComponent: () => import('./pages/artists/artists.component').then(m => m.ArtistsComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent)
    },
    {
        path: 'privacy',
        loadComponent: () => import('./pages/privacy/privacy.component').then(m => m.PrivacyComponent)
    },
    {
        path: 'terms',
        loadComponent: () => import('./pages/terms/terms.component').then(m => m.TermsComponent)
    },
    {
        path: 'analytics',
        loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
