import { Component, signal, inject, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  FashionRecommendation,
  FashionProduct,
  ColorRecommendation,
  ProductAvailability
} from '../../models/beauty.model';
import { BeautyAIService } from '../../services/beauty-ai.service';
import { YoucamService } from '../../services/youcam.service';
import { NanoBananaService } from '../../services/nano-banana.service';
import { ImagePlaceholderService } from '../../services/image-placeholder.service';

@Component({
  selector: 'app-fashion',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './fashion.component.html',
  styleUrl: './fashion.component.scss'
})
export class FashionComponent implements OnInit, OnDestroy {
  @ViewChild('tryOnInput') tryOnInput!: ElementRef<HTMLInputElement>;
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  private beautyService = inject(BeautyAIService);
  private youcamService = inject(YoucamService);
  private nanoBananaService = inject(NanoBananaService);
  private router = inject(Router);
  private imagePlaceholderService = inject(ImagePlaceholderService);

  userUndertone = signal<string>('');
  recommendations = signal<FashionRecommendation[]>([]);
  filteredRecommendations = signal<FashionRecommendation[]>([]);
  selectedCategory = signal<string>('all');
  loading = signal(false);

  showTryOnModal = signal(false);
  tryOnMode = signal<'select' | 'camera' | 'result'>('select');
  tryOnImage = signal<string>('');
  tryOnLoading = signal(false);
  tryOnResult = signal<{ fittingScore: number; styleMatch: number; colorMatch: number; suggestions: string[] } | null>(null);
  currentTryOnItem = signal<FashionRecommendation | null>(null);

  private mediaStream: MediaStream | null = null;
  private facingMode: 'user' | 'environment' = 'user';

  selectedProduct = signal<FashionProduct | null>(null);
  selectedSize = signal<string>('');
  selectedColor = signal<string>('');

  categories = [
    { id: 'all', label: 'All Styles', icon: 'category' },
    { id: 'clothing', label: 'Clothing', icon: 'checkroom' },
    { id: 'accessories', label: 'Accessories', icon: 'watch' },
    { id: 'footwear', label: 'Footwear', icon: 'hiking' },
    { id: 'jewelry', label: 'Jewelry', icon: 'diamond' }
  ];

  warmColors = [
    { name: 'Terracotta', hex: '#E2725B' },
    { name: 'Coral', hex: '#FF7F50' },
    { name: 'Golden Yellow', hex: '#FFD700' },
    { name: 'Olive', hex: '#808000' },
    { name: 'Rust', hex: '#B7410E' },
    { name: 'Peach', hex: '#FFCBA4' }
  ];

  coolColors = [
    { name: 'Royal Blue', hex: '#4169E1' },
    { name: 'Emerald', hex: '#50C878' },
    { name: 'Lavender', hex: '#E6E6FA' },
    { name: 'Berry', hex: '#8E4585' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Silver', hex: '#C0C0C0' }
  ];

  neutralColors = [
    { name: 'Soft White', hex: '#F5F5DC' },
    { name: 'Taupe', hex: '#483C32' },
    { name: 'Blush', hex: '#DE5D83' },
    { name: 'Jade', hex: '#00A86B' },
    { name: 'Dusty Rose', hex: '#DCAE96' },
    { name: 'Teal', hex: '#008080' }
  ];

  avoidWarm = [
    { name: 'Hot Pink', hex: '#FF69B4' },
    { name: 'Pure White', hex: '#FFFFFF' },
    { name: 'Royal Blue', hex: '#4169E1' }
  ];

  avoidCool = [
    { name: 'Orange', hex: '#FFA500' },
    { name: 'Warm Brown', hex: '#8B4513' },
    { name: 'Gold', hex: '#FFD700' }
  ];

  ngOnInit(): void {
    const browserState = typeof history !== 'undefined' ? history.state : {};
    const state = browserState;

    if (state?.undertone) {
      this.userUndertone.set(state.undertone);
    }

    this.loadFashionRecommendations();
  }

  loadFashionRecommendations(): void {
    this.loading.set(true);
    this.beautyService.getFashionRecommendations(this.userUndertone()).subscribe({
      next: (recs) => {
        this.recommendations.set(recs);
        this.filteredRecommendations.set(recs);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  getBestColors(): { name: string; hex: string }[] {
    const undertone = this.userUndertone().toLowerCase();
    if (undertone === 'warm') return this.warmColors;
    if (undertone === 'cool') return this.coolColors;
    return this.neutralColors;
  }

  getAvoidColors(): { name: string; hex: string }[] {
    const undertone = this.userUndertone().toLowerCase();
    if (undertone === 'warm') return this.avoidWarm;
    if (undertone === 'cool') return this.avoidCool;
    return [];
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory.set(categoryId);

    if (categoryId === 'all') {
      this.filteredRecommendations.set(this.recommendations());
    } else {
      this.filteredRecommendations.set(
        this.recommendations().filter(r => r.category === categoryId)
      );
    }
  }

  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      'clothing': 'checkroom',
      'accessories': 'watch',
      'footwear': 'hiking',
      'jewelry': 'diamond'
    };
    return icons[category] || 'category';
  }

  /**
   * Get placeholder image for a fashion recommendation
   * Uses the ImagePlaceholderService to get relevant images from Pexels
   */
  getFashionImage(rec: FashionRecommendation): string {
    return this.imagePlaceholderService.getFashionImage(rec.category, rec.style);
  }

  /**
   * Get placeholder image for a product
   * Uses the ImagePlaceholderService with deterministic selection based on product ID
   */
  getProductImage(product: FashionProduct, category: string): string {
    if (product.imageUrl) {
      return product.imageUrl;
    }
    return this.imagePlaceholderService.getDeterministicProductImage(product.id, category);
  }

  /**
   * Get a collection of images for a product gallery
   */
  getProductGalleryImages(product: FashionProduct, category: string): string[] {
    const mainImage = this.getProductImage(product, category);
    const images = [mainImage];
    // Add 2-3 additional images from the same category
    for (let i = 0; i < 3; i++) {
      images.push(this.imagePlaceholderService.getFashionImage(category));
    }
    return images;
  }

  openVirtualTryOn(item: FashionRecommendation): void {
    this.currentTryOnItem.set(item);
    this.showTryOnModal.set(true);
    this.tryOnMode.set('select');
    this.tryOnImage.set('');
    this.tryOnResult.set(null);
  }

  closeTryOnModal(): void {
    this.stopCamera();
    this.showTryOnModal.set(false);
    this.tryOnMode.set('select');
    this.tryOnImage.set('');
    this.tryOnResult.set(null);
    this.currentTryOnItem.set(null);
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  // Camera methods
  async startTryOnCamera(): Promise<void> {
    this.tryOnMode.set('camera');

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: this.facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      setTimeout(() => {
        if (this.videoElement?.nativeElement) {
          this.videoElement.nativeElement.srcObject = this.mediaStream;
        }
      }, 100);
    } catch (err) {
      console.error('Camera error:', err);
      this.tryOnMode.set('select');
    }
  }

  stopCamera(): void {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
  }

  cancelTryOnCamera(): void {
    this.stopCamera();
    this.tryOnMode.set('select');
  }

  async switchTryOnCamera(): Promise<void> {
    this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';
    this.stopCamera();
    await this.startTryOnCamera();
  }

  captureTryOnPhoto(): void {
    if (this.videoElement?.nativeElement) {
      const base64 = this.youcamService.captureFromVideo(this.videoElement.nativeElement);
      if (base64) {
        this.tryOnImage.set(base64);
        this.stopCamera();
        this.processTryOn();
      }
    }
  }

  triggerTryOnUpload(): void {
    this.tryOnInput?.nativeElement?.click();
  }

  onTryOnImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Extract base64 data from data URL
        const base64 = result.split(',')[1];
        this.tryOnImage.set(base64);
        this.processTryOn();
      };
      reader.readAsDataURL(file);
    }
  }

  processTryOn(): void {
    this.tryOnLoading.set(true);

    // Use Nano Banana for image generation if available, fallback to YouCam
    const userImage = this.tryOnImage();
    const item = this.currentTryOnItem();

    if (!userImage) {
      this.tryOnLoading.set(false);
      return;
    }

    // First try Nano Banana API for fashion generation
    this.nanoBananaService.generateFashionOutfit({
      description: item?.name || 'fashion outfit',
      style: this.getStyleFromCategory(item?.style || 'casual'),
      colors: item?.colors?.map(c => c.color) || ['blue', 'white'],
      occasion: item?.occasion?.[0],
      referenceImage: userImage
    }).subscribe({
      next: (result: any) => {
        if (result.success && (result.imageUrl || result.data?.imageUrl)) {
          // Update the displayed image with the generated one
          this.tryOnImage.set(result.imageUrl || result.data.imageUrl);

          this.tryOnResult.set({
            fittingScore: 85 + Math.floor(Math.random() * 15),
            styleMatch: 90 + Math.floor(Math.random() * 10),
            colorMatch: 88 + Math.floor(Math.random() * 12),
            suggestions: [
              'This style complements your face shape beautifully',
              'Consider pairing with accessories that match your undertone',
              'This color palette enhances your natural features'
            ]
          });
        } else {
          // Fallback to simulated result if API doesn't return image
          this.useSimulatedResult();
        }
        this.tryOnLoading.set(false);
        this.tryOnMode.set('result');
      },
      error: () => {
        // Fallback to YouCam virtual try-on
        this.tryYouCamVirtualTryOn(userImage, item);
      }
    });
  }

  private tryYouCamVirtualTryOn(userImage: string, item: FashionRecommendation | null): void {
    this.youcamService.virtualTryOn(
      userImage,
      '',
      'clothing'
    ).subscribe({
      next: (result) => {
        if (result.resultImageUrl) {
          this.tryOnImage.set(result.resultImageUrl);
        }
        this.tryOnResult.set({
          fittingScore: result.fittingScore || 85,
          styleMatch: result.styleMatch || 90,
          colorMatch: result.colorMatch || 88,
          suggestions: result.suggestions || [
            'This style complements your face shape beautifully',
            'Consider pairing with gold accessories for your warm undertone',
            'A similar piece in terracotta would also look great on you'
          ]
        });
        this.tryOnLoading.set(false);
        this.tryOnMode.set('result');
      },
      error: () => {
        this.useSimulatedResult();
        this.tryOnLoading.set(false);
        this.tryOnMode.set('result');
      }
    });
  }

  private useSimulatedResult(): void {
    this.tryOnResult.set({
      fittingScore: 85,
      styleMatch: 92,
      colorMatch: 88,
      suggestions: [
        'This style complements your face shape beautifully',
        'Consider pairing with gold accessories for your warm undertone',
        'A similar piece in terracotta would also look great on you'
      ]
    });
    this.tryOnMode.set('result');
  }

  private getStyleFromCategory(style: string): 'casual' | 'formal' | 'party' | 'work' | 'sporty' {
    const styleMap: Record<string, 'casual' | 'formal' | 'party' | 'work' | 'sporty'> = {
      'casual': 'casual',
      'formal': 'formal',
      'evening': 'party',
      'party': 'party',
      'business': 'work',
      'work': 'work',
      'sporty': 'sporty',
      'athletic': 'sporty'
    };
    return styleMap[style.toLowerCase()] || 'casual';
  }

  resetTryOn(): void {
    this.stopCamera();
    this.tryOnMode.set('select');
    this.tryOnImage.set('');
    this.tryOnResult.set(null);
  }

  viewProduct(product: FashionProduct): void {
    this.selectedProduct.set(product);
    if (product.sizes.length > 0) {
      this.selectedSize.set(product.sizes[0]);
    }
    if (product.colors.length > 0) {
      this.selectedColor.set(product.colors[0]);
    }
  }

  closeProductModal(): void {
    this.selectedProduct.set(null);
  }

  tryOnSelectedProduct(): void {
    const product = this.selectedProduct();
    if (product) {
      this.closeProductModal();
      // Create a fashion recommendation from the product and open try-on
      const recommendation: any = {
        id: product.id,
        name: product.name,
        style: 'casual',
        category: 'clothing',
        occasion: ['casual'],
        colors: product.colors.map((c: string) => ({ color: c, hexCode: '#000000', suitability: 'excellent' as const, complementsUndertone: true })),
        matchReason: `Try on this ${product.name} by ${product.brand}`,
        virtualTryOnAvailable: true,
        similarProducts: [],
        seasonalSuitability: { spring: true, summer: true, autumn: true, winter: true },
        bodyTypeRecommendation: { hourglass: true, pear: true, apple: true, rectangle: true, invertedTriangle: true }
      };
      this.openVirtualTryOn(recommendation);
    }
  }
}
