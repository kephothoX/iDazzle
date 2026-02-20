import { Injectable, inject } from '@angular/core';
import {
    Auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    user,
    User
} from '@angular/fire/auth';
import {
    Firestore,
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    limit,
    addDoc,
    updateDoc,
    deleteDoc,
    CollectionReference,
    DocumentData
} from '@angular/fire/firestore';
import {
    Storage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from '@angular/fire/storage';
import { Observable, from, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export interface BusinessProfile {
    id: string;
    ownerId: string;
    name: string;
    type: 'fashion' | 'makeup' | 'salon' | 'spa' | 'beauty_bar' | 'makeup_studio' | ' cosmetics' | 'other';
    description: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    website?: string;
    rating: number;
    reviewCount: number;
    imageUrls: string[];
    services: string[];
    brands: string[];
    priceRange: '$' | '$$' | '$$$' | '$$$$';
    openingHours: string;
    isVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface BusinessRegistrationRequest {
    email: string;
    password: string;
    businessName: string;
    businessType: BusinessProfile['type'];
    description: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    website?: string;
    services?: string[];
    brands?: string[];
    priceRange: BusinessProfile['priceRange'];
    openingHours: string;
}

@Injectable({
    providedIn: 'root'
})
export class FirebaseBusinessService {
    private auth = inject(Auth);
    private firestore = inject(Firestore);
    private storage = inject(Storage);

    /**
     * Register a new business with authentication
     */
    async registerBusiness(request: BusinessRegistrationRequest): Promise<{ success: boolean; userId?: string; error?: string }> {
        try {
            // Create user authentication
            const userCredential = await createUserWithEmailAndPassword(
                this.auth,
                request.email,
                request.password
            );

            const userId = userCredential.user.uid;

            // Create business profile
            const businessProfile: Omit<BusinessProfile, 'id'> = {
                ownerId: userId,
                name: request.businessName,
                type: request.businessType,
                description: request.description,
                address: request.address,
                city: request.city,
                country: request.country,
                phone: request.phone,
                email: request.email,
                website: request.website,
                rating: 0,
                reviewCount: 0,
                imageUrls: [],
                services: request.services || [],
                brands: request.brands || [],
                priceRange: request.priceRange,
                openingHours: request.openingHours,
                isVerified: false,
                createdAt: new Date(),
                updatedAt: new Date()
            };

            // Save to Firestore
            await this.createBusinessProfile(businessProfile);

            return { success: true, userId };
        } catch (error: any) {
            console.error('Registration error:', error);
            return { success: false, error: error.message };
        }
    }

    /**
     * Login business owner
     */
    async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
        try {
            await signInWithEmailAndPassword(this.auth, email, password);
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    }

    /**
     * Logout
     */
    async logout(): Promise<void> {
        await signOut(this.auth);
    }

    /**
     * Get current user
     */
    getCurrentUser(): Observable<User | null> {
        return user(this.auth);
    }

    /**
     * Create business profile
     */
    private async createBusinessProfile(profile: Omit<BusinessProfile, 'id'>): Promise<string> {
        const businessesRef = collection(this.firestore, 'businesses');
        const docRef = await addDoc(businessesRef, {
            ...profile,
            createdAt: profile.createdAt.toISOString(),
            updatedAt: profile.updatedAt.toISOString()
        });
        return docRef.id;
    }

    /**
     * Update business profile
     */
    async updateBusinessProfile(businessId: string, updates: Partial<BusinessProfile>): Promise<void> {
        const businessRef = doc(this.firestore, 'businesses', businessId);
        await updateDoc(businessRef, {
            ...updates,
            updatedAt: new Date().toISOString()
        });
    }

    /**
     * Get business by ID
     */
    async getBusinessById(businessId: string): Promise<BusinessProfile | null> {
        const businessRef = doc(this.firestore, 'businesses', businessId);
        const snapshot = await getDoc(businessRef);

        if (snapshot.exists()) {
            return { id: snapshot.id, ...snapshot.data() } as BusinessProfile;
        }
        return null;
    }

    /**
     * Get businesses by type
     */
    async getBusinessesByType(type: BusinessProfile['type']): Promise<BusinessProfile[]> {
        const businessesRef = collection(this.firestore, 'businesses') as CollectionReference<BusinessProfile>;
        const q = query(businessesRef, where('type', '==', type));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => {
            const data = doc.data();
            const { id: _, ...rest } = data;
            return { ...rest, id: doc.id } as BusinessProfile;
        });
    }

    /**
     * Search businesses by city
     */
    async searchBusinessesByCity(city: string, type?: BusinessProfile['type']): Promise<BusinessProfile[]> {
        const businessesRef = collection(this.firestore, 'businesses') as CollectionReference<BusinessProfile>;
        let q;

        if (type) {
            q = query(
                businessesRef,
                where('city', '==', city),
                where('type', '==', type)
            );
        } else {
            q = query(businessesRef, where('city', '==', city));
        }

        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const { id: _, ...rest } = data;
            return { ...rest, id: doc.id } as BusinessProfile;
        });
    }

    /**
     * Get all businesses with optional filters
     */
    async getAllBusinesses(
        type?: BusinessProfile['type'],
        limitCount: number = 50
    ): Promise<BusinessProfile[]> {
        const businessesRef = collection(this.firestore, 'businesses') as CollectionReference<BusinessProfile>;
        let q;

        if (type) {
            q = query(
                businessesRef,
                where('type', '==', type),
                limit(limitCount)
            );
        } else {
            q = query(businessesRef, limit(limitCount));
        }

        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => {
            const data = doc.data();
            const { id: _, ...rest } = data;
            return { ...rest, id: doc.id } as BusinessProfile;
        });
    }

    /**
     * Upload business images
     */
    async uploadBusinessImages(businessId: string, files: File[]): Promise<string[]> {
        const imageUrls: string[] = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const storageRef = ref(this.storage, `businesses/${businessId}/images/${Date.now()}_${file.name}`);

            const snapshot = await uploadBytes(storageRef, file);
            const url = await getDownloadURL(snapshot.ref);
            imageUrls.push(url);
        }

        return imageUrls;
    }

    /**
     * Delete business image
     */
    async deleteBusinessImage(imageUrl: string): Promise<void> {
        const storageRef = ref(this.storage, imageUrl);
        await deleteObject(storageRef);
    }

    /**
     * Update business images
     */
    async updateBusinessImages(businessId: string, newImages: File[]): Promise<string[]> {
        const newUrls = await this.uploadBusinessImages(businessId, newImages);

        // Get existing business
        const business = await this.getBusinessById(businessId);
        if (business) {
            const allImages = [...business.imageUrls, ...newUrls];
            await this.updateBusinessProfile(businessId, { imageUrls: allImages });
        }

        return newUrls;
    }

    /**
     * Get current user's business
     */
    async getCurrentUserBusiness(): Promise<BusinessProfile | null> {
        const user = this.auth.currentUser;
        if (!user) return null;

        const businessesRef = collection(this.firestore, 'businesses') as CollectionReference<BusinessProfile>;
        const q = query(businessesRef, where('ownerId', '==', user.uid));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            const data = doc.data();
            const { id: _, ...rest } = data;
            return { ...rest, id: doc.id } as BusinessProfile;
        }
        return null;
    }

    /**
     * Delete business account
     */
    async deleteBusiness(businessId: string): Promise<void> {
        // Delete images from storage
        const business = await this.getBusinessById(businessId);
        if (business && business.imageUrls.length > 0) {
            for (const imageUrl of business.imageUrls) {
                try {
                    await this.deleteBusinessImage(imageUrl);
                } catch (e) {
                    console.warn('Could not delete image:', imageUrl);
                }
            }
        }

        // Delete from Firestore
        const businessRef = doc(this.firestore, 'businesses', businessId);
        await deleteDoc(businessRef);
    }
}
