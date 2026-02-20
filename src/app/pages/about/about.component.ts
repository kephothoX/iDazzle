import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss'
})
export class AboutComponent {
    teamMembers = [
        {
            name: 'Sarah Chen',
            role: 'CEO & Founder',
            image: '👩‍💼',
            bio: 'Former beauty tech executive with 15+ years experience in AI and cosmetics industry.'
        },
        {
            name: 'Dr. Michael Roberts',
            role: 'Chief AI Officer',
            image: '👨‍🔬',
            bio: 'PhD in Computer Vision from MIT, pioneering AI-powered beauty analysis technology.'
        },
        {
            name: 'Emma Williams',
            role: 'Head of Product',
            image: '👩‍🎨',
            bio: 'Award-winning product designer passionate about creating inclusive beauty experiences.'
        },
        {
            name: 'James Park',
            role: 'CTO',
            image: '👨‍💻',
            bio: 'Tech visionary specializing in machine learning and augmented reality applications.'
        }
    ];

    milestones = [
        { year: '2020', title: 'The Beginning', description: 'IDazzle was founded with a vision to democratize beauty technology.' },
        { year: '2021', title: 'AI Launch', description: 'Launched our revolutionary AI-powered face analysis technology.' },
        { year: '2022', title: 'Global Expansion', description: 'Expanded to 50+ countries with millions of users worldwide.' },
        { year: '2023', title: 'Virtual Try-On', description: 'Introduced real-time virtual makeup try-on using AR technology.' },
        { year: '2024', title: 'Industry Recognition', description: 'Named "Best Beauty Tech Innovation" by Beauty Tech Awards.' }
    ];

    values = [
        {
            icon: 'diversity_3',
            title: 'Inclusivity',
            description: 'We believe beauty comes in all forms. Our AI is trained on diverse datasets to serve everyone equally.'
        },
        {
            icon: 'psychology',
            title: 'Innovation',
            description: 'We push the boundaries of AI and AR technology to create transformative beauty experiences.'
        },
        {
            icon: 'privacy_tip',
            title: 'Privacy First',
            description: 'Your data is yours. We use advanced encryption and never sell personal information.'
        },
        {
            icon: 'eco',
            title: 'Sustainability',
            description: 'Committed to reducing beauty waste through virtual try-on and conscious recommendations.'
        }
    ];
}
