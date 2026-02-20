import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService, AnalyticsMetrics } from '../../services/analytics.service';

@Component({
    selector: 'app-analytics',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './analytics.component.html',
    styleUrl: './analytics.component.scss'
})
export class AnalyticsComponent implements OnInit {
    private analyticsService = inject(AnalyticsService);

    metrics: AnalyticsMetrics | null = null;
    selectedPeriod = '30d';

    // Chart data
    chartData = {
        analyses: [] as number[],
        tryOns: [] as number[],
        labels: [] as string[]
    };

    ngOnInit(): void {
        this.loadAnalytics();
    }

    loadAnalytics(): void {
        this.analyticsService.getAnalytics().subscribe(metrics => {
            this.metrics = metrics;
            this.prepareChartData();
        });
    }

    private prepareChartData(): void {
        if (!this.metrics) return;

        this.chartData = {
            analyses: this.metrics.dailyStats.map(d => d.analyses),
            tryOns: this.metrics.dailyStats.map(d => d.tryOns),
            labels: this.metrics.dailyStats.map(d => {
                const date = new Date(d.date);
                return `${date.getMonth() + 1}/${date.getDate()}`;
            })
        };
    }

    getMaxValue(data: number[]): number {
        return Math.max(...data, 1);
    }

    getBarHeight(value: number, max: number): number {
        return max > 0 ? (value / max) * 100 : 0;
    }

    formatNumber(num: number): string {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    getPercentageChange(current: number, previous: number): { value: number; positive: boolean } {
        if (previous === 0) return { value: 0, positive: true };
        const change = ((current - previous) / previous) * 100;
        return { value: Math.abs(change), positive: change >= 0 };
    }

    exportAnalytics(): void {
        const data = this.analyticsService.exportData();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `idazzle-analytics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }

    refreshData(): void {
        this.loadAnalytics();
    }
}
