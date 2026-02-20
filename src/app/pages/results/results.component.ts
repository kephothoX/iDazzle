import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FaceData, ProductRecommendation } from '../../models/face-analysis.model';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent implements OnInit {
  private router = inject(Router);

  analysisData = signal<FaceData | null>(null);
  capturedImage = signal<string>('');
  activeTab = signal<string>('foundation');

  circumference = 2 * Math.PI * 45;

  productTabs = [
    { key: 'foundation', label: 'Foundation', icon: 'face_retouching_natural' },
    { key: 'lipColor', label: 'Lip Color', icon: 'palette' },
    { key: 'eyeShadow', label: 'Eye Shadow', icon: 'visibility' },
    { key: 'blush', label: 'Blush', icon: 'favorite' }
  ];

  ngOnInit(): void {
    const navigation = (this.router as any).getCurrentNavigation();
    const browserState = typeof history !== 'undefined' ? history.state : {};
    const state = navigation?.extras.state || browserState;

    if (state?.analysisData) {
      this.analysisData.set(state.analysisData);
      this.capturedImage.set(state.image || '');
    }
  }

  scoreOffset(): number {
    const score = this.analysisData()?.beautyScore || 0;
    return this.circumference - (score / 100) * this.circumference;
  }

  getActiveProducts(): ProductRecommendation[] {
    const data = this.analysisData();
    if (!data) return [];

    const key = this.activeTab() as keyof typeof data.recommendations;
    const products = data.recommendations[key];

    if (Array.isArray(products) && products.length > 0 && typeof products[0] === 'object' && products[0] !== null && 'name' in products[0]) {
      return products as ProductRecommendation[];
    }
    return [];
  }

  newAnalysis(): void {
    this.router.navigate(['/analyze']);
  }

  findArtists(): void {
    this.router.navigate(['/artists']);
  }
}
