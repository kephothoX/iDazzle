import { Component, signal, ViewChild, ElementRef, inject, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { YoucamService } from '../../services/youcam.service';
import { FaceAnalysisResult } from '../../models/face-analysis.model';

@Component({
    selector: 'app-analyze',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './analyze.component.html',
    styleUrl: './analyze.component.scss'
})
export class AnalyzeComponent implements OnDestroy {
    @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

    private youcamService = inject(YoucamService);
    private router = inject(Router);

    mode = signal<'select' | 'camera' | 'upload'>('select');
    capturedImage = signal<string>('');
    isAnalyzing = signal(false);
    analysisProgress = signal(0);
    analysisStep = signal('');
    error = signal<string>('');

    private mediaStream: MediaStream | null = null;
    private facingMode: 'user' | 'environment' = 'user';

    tips = [
        {
            icon: 'wb_sunny',
            title: 'Good Lighting',
            description: 'Face natural light for the clearest analysis'
        },
        {
            icon: 'face',
            title: 'No Makeup',
            description: 'Remove makeup for accurate skin analysis'
        },
        {
            icon: 'visibility',
            title: 'Clear View',
            description: 'Keep hair away from your face'
        },
        {
            icon: 'center_focus_strong',
            title: 'Center Frame',
            description: 'Position your face in the center'
        }
    ];

    ngOnDestroy(): void {
        this.stopCamera();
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
                this.mode.set('select');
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
                this.mode.set('upload');
            } catch (err) {
                console.error('File read error:', err);
                this.error.set('Unable to read file. Please try another image.');
            }
        }
    }

    retake(): void {
        this.capturedImage.set('');
        this.error.set('');
        this.mode.set('select');
    }

    analyzePhoto(): void {
        if (!this.capturedImage()) return;

        this.isAnalyzing.set(true);
        this.analysisProgress.set(0);
        this.error.set('');

        const steps = [
            { progress: 20, text: 'Detecting face...' },
            { progress: 40, text: 'Analyzing skin condition...' },
            { progress: 60, text: 'Identifying features...' },
            { progress: 80, text: 'Generating recommendations...' },
            { progress: 95, text: 'Finalizing analysis...' }
        ];

        let stepIndex = 0;
        const progressInterval = setInterval(() => {
            if (stepIndex < steps.length) {
                this.analysisProgress.set(steps[stepIndex].progress);
                this.analysisStep.set(steps[stepIndex].text);
                stepIndex++;
            }
        }, 400);

        this.youcamService.analyzeFace(this.capturedImage()).subscribe({
            next: (result: FaceAnalysisResult) => {
                clearInterval(progressInterval);
                this.analysisProgress.set(100);
                this.analysisStep.set('Analysis complete!');

                setTimeout(() => {
                    this.isAnalyzing.set(false);
                    if (result.success && result.data) {
                        this.router.navigate(['/results'], {
                            state: { analysisData: result.data, image: this.capturedImage() }
                        });
                    } else {
                        this.error.set(result.error || 'Analysis failed. Please try again.');
                    }
                }, 500);
            },
            error: (err: Error) => {
                clearInterval(progressInterval);
                this.isAnalyzing.set(false);
                this.error.set('An error occurred during analysis. Please try again.');
                console.error('Analysis error:', err);
            }
        });
    }
}
