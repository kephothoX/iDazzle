import { Component, inject, ViewChild } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GeminiAPIService } from '../../services/gemini-api.service';
import { TryOnModalComponent, TryOnConfig } from '../../components/try-on-modal/try-on-modal.component';

interface HeroFeature {
  icon: string;
  text: string;
}

interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  gradient: string;
  highlights: string[];
  route: string;
}

interface Artist {
  id: number;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  image: string;
}

interface FashionDesigner {
  id: number;
  name: string;
  collection: string;
  style: string;
  image: string;
}

interface TryOnItem {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, TryOnModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  @ViewChild('tryOnModal') tryOnModal!: TryOnModalComponent;

  private geminiService = inject(GeminiAPIService);
  private router = inject(Router);

  showTryOnModal = false;
  selectedTryOnConfig: TryOnConfig | null = null;

  heroFeatures: HeroFeature[] = [
    { icon: 'face', text: 'Face Analysis' },
    { icon: 'spa', text: 'Skincare Plans' },
    { icon: 'checkroom', text: 'Fashion Matching' },
    { icon: 'eco', text: 'Natural Remedies' }
  ];

  features: FeatureCard[] = [
    {
      icon: 'face_retouching_natural',
      title: 'AI Face Analysis',
      description: 'Advanced AI analyzes your face shape, skin type, undertone, and unique features',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      highlights: ['Face Shape', 'Skin Type', 'Undertone'],
      route: '/analyze'
    },
    {
      icon: 'spa',
      title: 'Skincare Plans',
      description: 'Personalized daily routines and natural remedies for your skin concerns',
      gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      highlights: ['Daily Routine', 'DIY Remedies', 'Diet Tips'],
      route: '/skincare'
    },
    {
      icon: 'checkroom',
      title: 'Fashion & Style',
      description: 'Colors and styles that complement your features with virtual try-on',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      highlights: ['Color Matching', 'Virtual Try-On', 'Style Guide'],
      route: '/fashion'
    },
    {
      icon: 'shopping_bag',
      title: 'Shop Products',
      description: 'Find recommended products with prices and store locations near you',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      highlights: ['Price Compare', 'Store Locator', 'Deals'],
      route: '/products'
    }
  ];

  analysisFeatures: string[] = [
    'Face shape detection with 92%+ accuracy',
    'Skin type and condition assessment',
    'Color undertone identification',
    'Skin age calculation vs actual age',
    'Personalized product recommendations',
    'Natural remedy suggestions',
    'Fashion color palette matching'
  ];

  sampleProducts = [
    { name: 'Luminous Foundation', brand: 'Giorgio Armani', price: '64.00', icon: 'face_retouching_natural', stores: 3 },
    { name: 'Vitamin C Serum', brand: 'SkinCeuticals', price: '169.00', icon: 'science', stores: 5 },
    { name: 'Ruby Woo Lipstick', brand: 'MAC', price: '21.00', icon: 'palette', stores: 4 },
    { name: 'Modern Renaissance', brand: 'ABH', price: '45.00', icon: 'visibility', stores: 2 }
  ];

  // Featured Artists for booking
  featuredArtists: Artist[] = [
    { id: 1, name: 'Sarah Mitchell', specialty: 'Bridal & Events', location: 'New York, NY', rating: 4.9, image: '' },
    { id: 2, name: 'Marcus Chen', specialty: 'Editorial & Fashion', location: 'Los Angeles, CA', rating: 5.0, image: '' },
    { id: 3, name: 'Elena Rodriguez', specialty: 'Special FX & Film', location: 'Atlanta, GA', rating: 4.8, image: '' }
  ];

  // Featured Fashion Designers
  featuredDesigners: FashionDesigner[] = [
    { id: 1, name: 'Amara Couture', collection: 'Spring Elegance', style: 'Modern Classic', image: '' },
    { id: 2, name: 'Zenith Studio', collection: 'Urban Fusion', style: 'Contemporary', image: '' },
    { id: 3, name: 'Luxe Atelier', collection: 'Evening Glam', style: 'High Fashion', image: '' }
  ];

  // Try It On Items
  tryOnItems: TryOnItem[] = [
    { id: 1, name: 'Matte Lipstick Set', category: 'Lipstick', brand: 'MAC', price: 45, image: '' },
    { id: 2, name: 'Eyeshadow Palette', category: 'Eye Makeup', brand: 'Urban Decay', price: 54, image: '' },
    { id: 3, name: 'Foundation Shade', category: 'Foundation', brand: 'Fenty Beauty', price: 40, image: '' },
    { id: 4, name: 'Blush Collection', category: 'Blush', brand: 'NARS', price: 38, image: '' }
  ];

  selectedTryOnItem: TryOnItem | null = null;

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  selectTryOnItem(item: TryOnItem): void {
    this.selectedTryOnItem = item;
    this.openTryOnModal(item);
  }

  openTryOnModal(item: TryOnItem): void {
    this.selectedTryOnConfig = {
      productType: item.category,
      productName: item.name,
      productBrand: item.brand,
      productPrice: item.price,
      productImage: item.image
    };
    this.showTryOnModal = true;
  }

  closeTryOnModal(): void {
    this.showTryOnModal = false;
    this.selectedTryOnConfig = null;
  }

  onTryOnComplete(result: any): void {
    console.log('Try-on completed:', result);
    // Could navigate to results or show success message
  }

  bookArtist(artist: Artist): void {
    // Navigate to artists page with the selected artist data
    this.router.navigate(['/artists'], {
      state: { selectedArtist: artist },
      queryParams: { highlight: artist.id }
    });
  }

  viewDesigner(designer: FashionDesigner): void {
    // Navigate to fashion page with the selected designer data
    this.router.navigate(['/fashion'], {
      state: { selectedDesigner: designer },
      queryParams: { designer: designer.id }
    });
  }

  applyAsArtist(): void {
    // Navigate to artist registration page
    this.router.navigate(['/artists'], {
      queryParams: { action: 'apply' }
    });
  }
}
