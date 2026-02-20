import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import {
    SkinImprovementPlan,
    NaturalRemedy
} from '../../models/beauty.model';

@Component({
    selector: 'app-skincare',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './skincare.component.html',
    styleUrl: './skincare.component.scss'
})
export class SkincareComponent implements OnInit {
    private router = inject(Router);

    skinPlan = signal<SkinImprovementPlan | null>(null);
    naturalRemedies = signal<NaturalRemedy[]>([]);
    activeTab = signal<string>('routine');

    tabs = [
        { id: 'routine', label: 'Daily Routine', icon: 'schedule' },
        { id: 'remedies', label: 'Natural Remedies', icon: 'eco' },
        { id: 'lifestyle', label: 'Lifestyle & Diet', icon: 'favorite' },
        { id: 'goals', label: 'Goals & Timeline', icon: 'flag' }
    ];

    ngOnInit(): void {
        const state = history.state;

        if (state?.skinPlan) {
            this.skinPlan.set(state.skinPlan);
        }

        if (state?.remedies) {
            this.naturalRemedies.set(state.remedies);
        }
    }

    getTipIcon(category: string): string {
        const icons: Record<string, string> = {
            'sleep': 'bedtime',
            'hydration': 'water_drop',
            'sun protection': 'wb_sunny',
            'stress': 'self_improvement',
            'exercise': 'fitness_center',
            'diet': 'restaurant'
        };
        return icons[category] || 'tips_and_updates';
    }
}
