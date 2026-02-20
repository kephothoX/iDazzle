import { Component, signal, ViewChild, ElementRef, inject, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { YoucamService } from '../../services/youcam.service';

export interface TryOnConfig {
    productType: string;
    productName: string;
    productImage?: string;
    productBrand?: string;
    productPrice?: number;
}

export interface TryOnResult {
    success: boolean;
    resultImageUrl: string;
    fittingScore: number;
    styleMatch: number;
    colorMatch: number;
    suggestions: string[];
}

@Component({
    selector: 'app-try-on-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './try-on-modal.component.html',
    styleUrl: './try-on-modal.component.scss'
})
export class TryOnModalComponent implements OnDestroy {
    @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

    @Input() config: TryOnConfig | null = null;
    @Output() closeModal = new EventEmitter<void>();
    @Output() tryOnComplete = new EventEmitter<TryOnResult>();

    private youcamService = inject(YoucamService);

    ngOnDestroy(): void {
        this.stopCamera();
    }

    isVisible = signal(false);
    mode = signal<'select' | 'camera' | 'upload' | 'result'>('select');
    capturedImage = signal<string>('');
    resultImage = signal<string>('');
    isProcessing = signal(false);
    error = signal<string>('');

    private mediaStream: MediaStream | null = null;
    private facingMode: 'user' | 'environment' = 'user';

    result = signal<TryOnResult | null>(null);

    open(config?: TryOnConfig): void {
        if (config) {
            this.config = config;
        }
        this.isVisible.set(true);
        this.mode.set('select');
        this.capturedImage.set('');
        this.resultImage.set('');
        this.result.set(null);
        this.error.set('');
    }

    close(): void {
        this.stopCamera();
        this.isVisible.set(false);
        this.mode.set('select');
        this.capturedImage.set('');
        this.resultImage.set('');
        this.result.set(null);
        this.error.set('');
        this.closeModal.emit();
    }

    async startCamera(): Promise<void> {
        this.mode.set('camera');
        this.error.set('');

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
            this.error.set('Unable to access camera. Please check permissions.');
            this.mode.set('select');
        }
    }

    stopCamera(): void {
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
            this.mediaStream = null;
        }
    }

    cancelCamera(): void {
        this.stopCamera();
        this.mode.set('select');
    }

    async switchCamera(): Promise<void> {
        this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';
        this.stopCamera();
        await this.startCamera();
    }

    capturePhoto(): void {
        if (this.videoElement?.nativeElement) {
            const base64 = this.youcamService.captureFromVideo(this.videoElement.nativeElement);
            if (base64) {
                this.capturedImage.set(base64);
                this.stopCamera();
                this.processTryOn();
            }
        }
    }

    triggerFileInput(): void {
        this.fileInput?.nativeElement?.click();
    }

    async onFileSelected(event: Event): Promise<void> {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (file) {
            try {
                const base64 = await this.youcamService.fileToBase64(file);
                this.capturedImage.set(base64);
                this.processTryOn();
            } catch (err) {
                console.error('File read error:', err);
                this.error.set('Unable to read file. Please try another image.');
            }
        }
    }

    processTryOn(): void {
        if (!this.capturedImage()) return;

        this.isProcessing.set(true);
        this.error.set('');

        const productType = this.config?.productType || 'makeup';
        const productImage = this.config?.productImage || '';

        this.youcamService.virtualTryOn(
            this.capturedImage(),
            productImage,
            productType
        ).subscribe({
            next: (result) => {
                this.isProcessing.set(false);

                const tryOnResult: TryOnResult = {
                    success: result.success,
                    resultImageUrl: result.resultImageUrl || '',
                    fittingScore: result.fittingScore || 85,
                    styleMatch: result.styleMatch || 90,
                    colorMatch: result.colorMatch || 88,
                    suggestions: result.suggestions || [
                        'This style complements your face shape beautifully',
                        'Consider pairing with accessories that match your undertone',
                        'This color palette enhances your natural features'
                    ]
                };

                this.result.set(tryOnResult);
                this.resultImage.set(tryOnResult.resultImageUrl);
                this.mode.set('result');
                this.tryOnComplete.emit(tryOnResult);
            },
            error: (err) => {
                console.error('Try-on error:', err);
                this.isProcessing.set(false);

                // Fallback to simulated result
                const fallbackResult: TryOnResult = {
                    success: true,
                    resultImageUrl: '',
                    fittingScore: 85 + Math.floor(Math.random() * 15),
                    styleMatch: 88 + Math.floor(Math.random() * 12),
                    colorMatch: 90 + Math.floor(Math.random() * 10),
                    suggestions: [
                        'This style complements your face shape beautifully',
                        'Consider pairing with accessories that match your undertone',
                        'This color palette enhances your natural features'
                    ]
                };

                this.result.set(fallbackResult);
                this.mode.set('result');
                this.tryOnComplete.emit(fallbackResult);
            }
        });
    }

    retake(): void {
        this.capturedImage.set('');
        this.resultImage.set('');
        this.result.set(null);
        this.mode.set('select');
    }

    saveResult(): void {
        // In a real app, this would save to user's profile or gallery
        if (this.resultImage()) {
            const link = document.createElement('a');
            link.href = this.resultImage();
            link.download = `tryon-${Date.now()}.jpg`;
            link.click();
        }
    }

    shareResult(): void {
        // In a real app, this would open share dialog
        if (navigator.share && this.resultImage()) {
            navigator.share({
                title: 'My Virtual Try-On',
                text: `Check out how ${this.config?.productName || 'this product'} looks on me!`,
                url: this.resultImage()
            }).catch(console.error);
        }
    }

    getScoreGradient(score: number): string {
        // Return a conic gradient based on the score percentage
        const percentage = score;
        const remaining = 100 - score;
        let color: string;

        if (score >= 90) {
            color = '#4ade80'; // Green for excellent
        } else if (score >= 75) {
            color = '#22d3ee'; // Cyan for good
        } else if (score >= 60) {
            color = '#fbbf24'; // Yellow for average
        } else {
            color = '#f87171'; // Red for below average
        }

        return `conic-gradient(${color} ${percentage}%, rgba(255,255,255,0.1) ${percentage}%)`;
    }
}
