import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';

interface MakeupArtist {
  id: number;
  name: string;
  avatar: string;
  specialty: string[];
  location: string;
  rating: number;
  reviews: number;
  experience: number;
  priceRange: string;
  bio: string;
  available: boolean;
  portfolio: string[];
}

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './artists.component.html',
  styleUrl: './artists.component.scss'
})
export class ArtistsComponent {
  searchQuery = '';
  selectedSpecialty = '';

  filteredArtists = signal<MakeupArtist[]>([]);

  // Selected artist for booking
  selectedArtist = signal<MakeupArtist | null>(null);
  showBookingModal = false;
  showPortfolioModal = false;
  showApplyModal = false;

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  specialties = ['All', 'Bridal', 'Editorial', 'Special FX', 'Everyday Glam', 'Film & TV', 'Fashion'];

  artists: MakeupArtist[] = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      avatar: '',
      specialty: ['Bridal', 'Everyday Glam', 'Special Occasion'],
      location: 'New York, NY',
      rating: 4.9,
      reviews: 287,
      experience: 8,
      priceRange: '$150-$300',
      bio: 'Specialized in creating timeless bridal looks that enhance natural beauty. Featured in Vogue Weddings.',
      available: true,
      portfolio: []
    },
    {
      id: 2,
      name: 'Marcus Chen',
      avatar: '',
      specialty: ['Editorial', 'Fashion', 'Film & TV'],
      location: 'Los Angeles, CA',
      rating: 5.0,
      reviews: 412,
      experience: 12,
      priceRange: '$200-$500',
      bio: 'Award-winning makeup artist with credits in major fashion magazines and Hollywood productions.',
      available: true,
      portfolio: []
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      avatar: '',
      specialty: ['Special FX', 'Film & TV', 'Editorial'],
      location: 'Atlanta, GA',
      rating: 4.8,
      reviews: 156,
      experience: 6,
      priceRange: '$100-$250',
      bio: 'Creative special effects and character makeup artist. Worked on independent films and theater productions.',
      available: false,
      portfolio: []
    },
    {
      id: 4,
      name: 'Jasmine Williams',
      avatar: '',
      specialty: ['Everyday Glam', 'Bridal', 'Fashion'],
      location: 'Chicago, IL',
      rating: 4.7,
      reviews: 198,
      experience: 5,
      priceRange: '$80-$200',
      bio: 'Passionate about making everyone feel beautiful. Expert in working with diverse skin tones.',
      available: true,
      portfolio: []
    },
    {
      id: 5,
      name: 'David Kim',
      avatar: '',
      specialty: ['Fashion', 'Editorial', 'Film & TV'],
      location: 'San Francisco, CA',
      rating: 4.9,
      reviews: 234,
      experience: 10,
      priceRange: '$180-$400',
      bio: 'Fashion week veteran with a modern, artistic approach to makeup. Known for innovative techniques.',
      available: true,
      portfolio: []
    },
    {
      id: 6,
      name: 'Aisha Patel',
      avatar: '',
      specialty: ['Bridal', 'Special Occasion', 'Everyday Glam'],
      location: 'Houston, TX',
      rating: 4.8,
      reviews: 312,
      experience: 7,
      priceRange: '$120-$280',
      bio: 'Specializing in South Asian bridal makeup and modern fusion looks. Certified in airbrush techniques.',
      available: false,
      portfolio: []
    }
  ];

  constructor() {
    this.filteredArtists.set([...this.artists]);
  }

  filterArtists(): void {
    let result = [...this.artists];

    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(query) ||
        a.specialty.some(s => s.toLowerCase().includes(query)) ||
        a.location.toLowerCase().includes(query)
      );
    }

    if (this.selectedSpecialty && this.selectedSpecialty !== 'All') {
      result = result.filter(a => a.specialty.includes(this.selectedSpecialty));
    }

    this.filteredArtists.set(result);
  }

  selectSpecialty(specialty: string): void {
    this.selectedSpecialty = specialty === this.selectedSpecialty ? '' : specialty;
    this.filterArtists();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedSpecialty = '';
    this.filteredArtists.set([...this.artists]);
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  // View artist's portfolio
  viewPortfolio(artist: MakeupArtist): void {
    this.selectedArtist.set(artist);
    this.showPortfolioModal = true;
  }

  closePortfolioModal(): void {
    this.showPortfolioModal = false;
    this.selectedArtist.set(null);
  }

  // Book an artist
  bookArtist(artist: MakeupArtist): void {
    if (!artist.available) {
      alert(`${artist.name} is currently not available for bookings.`);
      return;
    }
    this.selectedArtist.set(artist);
    this.showBookingModal = true;
  }

  closeBookingModal(): void {
    this.showBookingModal = false;
    this.selectedArtist.set(null);
  }

  confirmBooking(): void {
    const artist = this.selectedArtist();
    if (artist) {
      // In a real app, this would send booking request to backend
      alert(`Booking request sent to ${artist.name}! They will contact you shortly.`);
      this.closeBookingModal();
    }
  }

  // Join as artist
  openApplyModal(): void {
    this.showApplyModal = true;
  }

  closeApplyModal(): void {
    this.showApplyModal = false;
  }

  submitApplication(): void {
    // In a real app, this would submit the application to backend
    alert('Your application has been submitted! We will review it and get back to you within 2-3 business days.');
    this.closeApplyModal();
  }

  // Navigate to analysis page
  startAnalysis(): void {
    this.router.navigate(['/analyze']);
  }
}
