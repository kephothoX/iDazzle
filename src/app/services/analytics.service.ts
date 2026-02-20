import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface AnalyticsEvent {
    type: 'page_view' | 'face_analysis' | 'virtual_try_on' | 'product_view' | 'product_click' | 'artist_view' | 'search' | 'share' | 'download';
    timestamp: Date;
    data?: Record<string, any>;
    sessionId: string;
    userId?: string;
}

export interface AnalyticsMetrics {
    totalAnalyses: number;
    totalTryOns: number;
    totalProductViews: number;
    totalPageViews: number;
    uniqueVisitors: number;
    avgSessionDuration: number;
    topProducts: ProductMetric[];
    topCategories: CategoryMetric[];
    demographics: DemographicData;
    dailyStats: DailyStat[];
    recentActivity: AnalyticsEvent[];
}

export interface ProductMetric {
    productId: string;
    productName: string;
    views: number;
    tryOns: number;
    conversionRate: number;
}

export interface CategoryMetric {
    category: string;
    count: number;
    percentage: number;
}

export interface DemographicData {
    ageGroups: { range: string; count: number; percentage: number }[];
    skinTones: { tone: string; count: number; percentage: number }[];
    undertones: { type: string; count: number; percentage: number }[];
    locations: { country: string; count: number; percentage: number }[];
}

export interface DailyStat {
    date: string;
    analyses: number;
    tryOns: number;
    pageViews: number;
    uniqueVisitors: number;
}

@Injectable({
    providedIn: 'root'
})
export class AnalyticsService {
    private readonly STORAGE_KEY = 'idazzle_analytics';
    private readonly SESSION_KEY = 'idazzle_session_id';

    private events = signal<AnalyticsEvent[]>([]);
    private sessionId = this.getOrCreateSessionId();

    // Computed metrics
    totalAnalyses = computed(() =>
        this.events().filter(e => e.type === 'face_analysis').length
    );

    totalTryOns = computed(() =>
        this.events().filter(e => e.type === 'virtual_try_on').length
    );

    totalProductViews = computed(() =>
        this.events().filter(e => e.type === 'product_view').length
    );

    totalPageViews = computed(() =>
        this.events().filter(e => e.type === 'page_view').length
    );

    constructor(private http: HttpClient) {
        this.loadEventsFromStorage();
    }

    private getOrCreateSessionId(): string {
        let sessionId = sessionStorage.getItem(this.SESSION_KEY);
        if (!sessionId) {
            sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            sessionStorage.setItem(this.SESSION_KEY, sessionId);
        }
        return sessionId;
    }

    // Track events
    trackPageView(pageName: string): void {
        this.trackEvent('page_view', { page: pageName });
    }

    trackFaceAnalysis(data: { skinTone?: string; undertone?: string; features?: string[] }): void {
        this.trackEvent('face_analysis', data);
    }

    trackVirtualTryOn(data: { productType: string; productName: string; productId?: string }): void {
        this.trackEvent('virtual_try_on', data);
    }

    trackProductView(product: { id: string; name: string; category: string; brand: string }): void {
        this.trackEvent('product_view', product);
    }

    trackProductClick(product: { id: string; name: string; action: string }): void {
        this.trackEvent('product_click', product);
    }

    trackArtistView(artist: { id: string; name: string }): void {
        this.trackEvent('artist_view', artist);
    }

    trackSearch(query: string, results: number): void {
        this.trackEvent('search', { query, results });
    }

    trackShare(platform: string, contentType: string): void {
        this.trackEvent('share', { platform, contentType });
    }

    trackDownload(contentType: string): void {
        this.trackEvent('download', { contentType });
    }

    private trackEvent(type: AnalyticsEvent['type'], data?: Record<string, any>): void {
        const event: AnalyticsEvent = {
            type,
            timestamp: new Date(),
            data,
            sessionId: this.sessionId
        };

        this.events.update(events => [...events, event]);
        this.saveEventsToStorage();
    }

    // Get analytics data
    getAnalytics(): Observable<AnalyticsMetrics> {
        // In a real app, this would fetch from a backend
        // For now, we'll compute from local data and simulate some metrics
        return of(this.computeMetrics());
    }

    private computeMetrics(): AnalyticsMetrics {
        const events = this.events();
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        // Get unique sessions
        const uniqueSessions = new Set(events.map(e => e.sessionId)).size;

        // Compute top products
        const productViews = events.filter(e => e.type === 'product_view');
        const productCounts: Record<string, { name: string; views: number; tryOns: number }> = {};

        productViews.forEach(e => {
            const id = e.data?.['id'] || 'unknown';
            if (!productCounts[id]) {
                productCounts[id] = { name: e.data?.['name'] || 'Unknown', views: 0, tryOns: 0 };
            }
            productCounts[id].views++;
        });

        events.filter(e => e.type === 'virtual_try_on').forEach(e => {
            const id = e.data?.['productId'] || 'unknown';
            if (productCounts[id]) {
                productCounts[id].tryOns++;
            }
        });

        const topProducts: ProductMetric[] = Object.entries(productCounts)
            .map(([id, data]) => ({
                productId: id,
                productName: data.name,
                views: data.views,
                tryOns: data.tryOns,
                conversionRate: data.views > 0 ? Math.round((data.tryOns / data.views) * 100) : 0
            }))
            .sort((a, b) => b.views - a.views)
            .slice(0, 10);

        // Compute category metrics
        const categoryCounts: Record<string, number> = {};
        productViews.forEach(e => {
            const cat = e.data?.['category'] || 'other';
            categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
        });

        const totalCategoryViews = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
        const topCategories: CategoryMetric[] = Object.entries(categoryCounts)
            .map(([category, count]) => ({
                category,
                count,
                percentage: totalCategoryViews > 0 ? Math.round((count / totalCategoryViews) * 100) : 0
            }))
            .sort((a, b) => b.count - a.count);

        // Compute daily stats
        const dailyStats: DailyStat[] = [];
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dateStr = date.toISOString().split('T')[0];
            const dayEvents = events.filter(e =>
                new Date(e.timestamp).toISOString().split('T')[0] === dateStr
            );

            dailyStats.push({
                date: dateStr,
                analyses: dayEvents.filter(e => e.type === 'face_analysis').length,
                tryOns: dayEvents.filter(e => e.type === 'virtual_try_on').length,
                pageViews: dayEvents.filter(e => e.type === 'page_view').length,
                uniqueVisitors: new Set(dayEvents.map(e => e.sessionId)).size
            });
        }

        // Simulated demographics (in real app, would come from user profiles)
        const demographics: DemographicData = {
            ageGroups: [
                { range: '18-24', count: 1250, percentage: 25 },
                { range: '25-34', count: 1875, percentage: 37 },
                { range: '35-44', count: 1000, percentage: 20 },
                { range: '45-54', count: 625, percentage: 12 },
                { range: '55+', count: 250, percentage: 6 }
            ],
            skinTones: [
                { tone: 'Fair', count: 1500, percentage: 30 },
                { tone: 'Light', count: 1250, percentage: 25 },
                { tone: 'Medium', count: 1000, percentage: 20 },
                { tone: 'Olive', count: 750, percentage: 15 },
                { tone: 'Dark', count: 500, percentage: 10 }
            ],
            undertones: [
                { type: 'Warm', count: 2000, percentage: 40 },
                { type: 'Cool', count: 1750, percentage: 35 },
                { type: 'Neutral', count: 1250, percentage: 25 }
            ],
            locations: [
                { country: 'United States', count: 2500, percentage: 50 },
                { country: 'United Kingdom', count: 750, percentage: 15 },
                { country: 'Canada', count: 500, percentage: 10 },
                { country: 'Australia', count: 400, percentage: 8 },
                { country: 'Germany', count: 350, percentage: 7 },
                { country: 'Other', count: 500, percentage: 10 }
            ]
        };

        return {
            totalAnalyses: events.filter(e => e.type === 'face_analysis').length,
            totalTryOns: events.filter(e => e.type === 'virtual_try_on').length,
            totalProductViews: events.filter(e => e.type === 'product_view').length,
            totalPageViews: events.filter(e => e.type === 'page_view').length,
            uniqueVisitors: uniqueSessions,
            avgSessionDuration: 245, // Simulated in seconds
            topProducts,
            topCategories,
            demographics,
            dailyStats,
            recentActivity: events.slice(-20).reverse()
        };
    }

    // Storage methods
    private saveEventsToStorage(): void {
        try {
            // Only keep last 1000 events in local storage
            const eventsToSave = this.events().slice(-1000);
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(eventsToSave));
        } catch (e) {
            console.warn('Could not save analytics to storage:', e);
        }
    }

    private loadEventsFromStorage(): void {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                this.events.set(parsed.map((e: AnalyticsEvent) => ({
                    ...e,
                    timestamp: new Date(e.timestamp)
                })));
            }
        } catch (e) {
            console.warn('Could not load analytics from storage:', e);
        }
    }

    // Clear analytics (for testing/privacy)
    clearAnalytics(): void {
        this.events.set([]);
        localStorage.removeItem(this.STORAGE_KEY);
    }

    // Export analytics data
    exportData(): string {
        return JSON.stringify(this.events(), null, 2);
    }
}
