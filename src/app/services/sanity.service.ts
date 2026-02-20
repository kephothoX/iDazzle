import { Injectable, inject } from '@angular/core';
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { APP_ENVIRONMENT, AppEnvironment } from '../app.config';

@Injectable({
    providedIn: 'root'
})
export class SanityService {
    private env = inject(APP_ENVIRONMENT);

    private client = createClient({
        projectId: this.env.sanity_project_id,
        dataset: this.env.sanity_dataset,
        apiVersion: this.env.sanity_api_version,
        useCdn: true
    });

    private builder = imageUrlBuilder(this.client);

    getFashionDesigns(): Observable<any[]> {
        const query = `*[_type == "fashionDesign" && isPublic == true] | order(_createdAt desc) {
      _id, title, description, category, style, colors,
      "imageUrls": images[].asset->url,
      "designer": designer->{name, avatar}, price, likes, _createdAt
    }`;
        return from(this.client.fetch(query)) as Observable<any[]>;
    }

    getArtists(): Observable<any[]> {
        const query = `*[_type == "artist"] | order(rating desc) {
      _id, name, "avatar": avatar.asset->url, specialty, bio,
      location, rating, reviewCount, experience,
      "portfolio": portfolio[].asset->url, isAvailable, _createdAt
    }`;
        return from(this.client.fetch(query)) as Observable<any[]>;
    }

    registerArtist(artist: any): Observable<string> {
        const doc = {
            _type: 'artist',
            name: artist.name,
            email: artist.email,
            specialty: artist.specialty,
            bio: artist.bio,
            location: artist.location,
            rating: 0,
            reviewCount: 0,
            isAvailable: true
        };
        return from(this.client.create(doc)).pipe(map((r: any) => r._id));
    }

    submitDesign(design: any): Observable<string> {
        const doc = {
            _type: 'fashionDesign',
            title: design.title,
            description: design.description,
            category: design.category,
            designer: { _type: 'reference', _ref: design.designerId },
            price: design.price,
            isPublic: design.isPublic,
            likes: 0
        };
        return from(this.client.create(doc)).pipe(map((r: any) => r._id));
    }

    urlFor(source: any): string {
        return this.builder.image(source).url();
    }

    imageUrl(source: any, width?: number, height?: number): string {
        let b = this.builder.image(source);
        if (width) b = b.width(width);
        if (height) b = b.height(height);
        return b.url();
    }
}
