import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-terms',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './terms.component.html',
    styleUrl: './terms.component.scss'
})
export class TermsComponent {
    lastUpdated = 'February 19, 2026';

    sections = [
        {
            id: 'acceptance',
            title: 'Acceptance of Terms',
            icon: 'check_circle',
            content: `
                <p>By accessing or using IDazzle's AI-powered beauty analysis platform ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.</p>
                <p>These Terms constitute a legally binding agreement between you and IDazzle Inc. ("Company," "we," "us," or "our") governing your use of the Service.</p>
            `
        },
        {
            id: 'description',
            title: 'Description of Service',
            icon: 'auto_awesome',
            content: `
                <p>IDazzle provides AI-powered beauty analysis services including:</p>
                <ul>
                    <li><strong>Face Analysis:</strong> AI-driven analysis of facial features, skin conditions, and beauty characteristics</li>
                    <li><strong>Virtual Try-On:</strong> Augmented reality technology for virtual makeup and product try-on</li>
                    <li><strong>Product Recommendations:</strong> Personalized beauty product suggestions based on your analysis</li>
                    <li><strong>Style Guidance:</strong> Fashion and style recommendations tailored to your profile</li>
                </ul>
                <p>Our Service is provided for personal, non-commercial use unless otherwise authorized by us.</p>
            `
        },
        {
            id: 'account',
            title: 'Account Registration and Security',
            icon: 'account_circle',
            content: `
                <p>To access certain features of the Service, you may be required to create an account. You agree to:</p>
                <ul>
                    <li>Provide accurate, current, and complete information during registration</li>
                    <li>Maintain and update your information to keep it accurate</li>
                    <li>Keep your password confidential and secure</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of any unauthorized access or security breach</li>
                </ul>
                <p>We reserve the right to suspend or terminate accounts that violate these Terms or engage in fraudulent activity.</p>
            `
        },
        {
            id: 'acceptable-use',
            title: 'Acceptable Use Policy',
            icon: 'rule',
            content: `
                <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                <ul>
                    <li>Use the Service in any way that violates applicable laws or regulations</li>
                    <li>Upload, analyze, or process images of other people without their consent</li>
                    <li>Use the Service to harass, abuse, or harm others</li>
                    <li>Attempt to reverse engineer, decompile, or extract source code from the Service</li>
                    <li>Interfere with or disrupt the Service or servers</li>
                    <li>Use automated systems or bots to access the Service without permission</li>
                    <li>Upload malicious code, viruses, or harmful content</li>
                    <li>Use the Service for commercial purposes without authorization</li>
                </ul>
            `
        },
        {
            id: 'intellectual-property',
            title: 'Intellectual Property Rights',
            icon: 'copyright',
            content: `
                <p>The Service and its original content, features, and functionality are owned by IDazzle and are protected by international copyright, trademark, and other intellectual property laws.</p>
                <p><strong>Our Rights:</strong> The IDazzle name, logo, and all related names, logos, product and service names, designs, and slogans are trademarks of IDazzle Inc. You may not use such marks without our prior written permission.</p>
                <p><strong>Your Content:</strong> You retain ownership of content you upload to the Service, including photos. By uploading content, you grant us a limited license to process and analyze it for the purpose of providing the Service.</p>
                <p><strong>AI-Generated Content:</strong> Recommendations, analysis results, and AI-generated content are provided for informational purposes and remain our intellectual property.</p>
            `
        },
        {
            id: 'privacy',
            title: 'Privacy and Data Protection',
            icon: 'privacy_tip',
            content: `
                <p>Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy. By using the Service, you consent to the collection and use of your information as described in the Privacy Policy.</p>
                <p>Key privacy commitments:</p>
                <ul>
                    <li>We do not sell your personal information to third parties</li>
                    <li>Facial images are processed securely and not stored permanently unless you choose to save them</li>
                    <li>You can request deletion of your data at any time</li>
                    <li>We implement industry-standard security measures to protect your data</li>
                </ul>
            `
        },
        {
            id: 'disclaimer',
            title: 'Disclaimer of Warranties',
            icon: 'info',
            content: `
                <p>THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:</p>
                <ul>
                    <li>Implied warranties of merchantability and fitness for a particular purpose</li>
                    <li>Warranties that the Service will be uninterrupted, error-free, or secure</li>
                    <li>Warranties regarding the accuracy or reliability of AI analysis results</li>
                </ul>
                <p><strong>Important:</strong> Our AI beauty analysis is for informational and entertainment purposes only. Results should not be considered medical or professional advice. Always consult qualified professionals for health and skincare concerns.</p>
            `
        },
        {
            id: 'limitation',
            title: 'Limitation of Liability',
            icon: 'gavel',
            content: `
                <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, IDAZZLE SHALL NOT BE LIABLE FOR:</p>
                <ul>
                    <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                    <li>Loss of profits, data, or other intangible losses</li>
                    <li>Damages resulting from reliance on AI analysis or recommendations</li>
                    <li>Damages resulting from unauthorized access to your account</li>
                    <li>Damages exceeding the amount you paid us in the past 12 months</li>
                </ul>
                <p>Some jurisdictions do not allow the exclusion of certain warranties or limitations of liability, so some of the above may not apply to you.</p>
            `
        },
        {
            id: 'indemnification',
            title: 'Indemnification',
            icon: 'shield',
            content: `
                <p>You agree to indemnify, defend, and hold harmless IDazzle and its officers, directors, employees, agents, and affiliates from any claims, damages, losses, or expenses (including reasonable attorneys' fees) arising from:</p>
                <ul>
                    <li>Your use of the Service</li>
                    <li>Your violation of these Terms</li>
                    <li>Your violation of any third-party rights</li>
                    <li>Content you upload to the Service</li>
                    <li>Your violation of applicable laws or regulations</li>
                </ul>
            `
        },
        {
            id: 'termination',
            title: 'Termination',
            icon: 'cancel',
            content: `
                <p>We may terminate or suspend your account and access to the Service immediately, without prior notice, for any reason, including:</p>
                <ul>
                    <li>Violation of these Terms</li>
                    <li>Conduct that we determine to be harmful to other users or the Service</li>
                    <li>Extended periods of inactivity</li>
                    <li>Legal or regulatory requirements</li>
                </ul>
                <p>Upon termination, your right to use the Service will immediately cease. You may terminate your account at any time through your account settings or by contacting us.</p>
            `
        },
        {
            id: 'changes',
            title: 'Changes to Terms',
            icon: 'update',
            content: `
                <p>We reserve the right to modify these Terms at any time. We will provide notice of significant changes via:</p>
                <ul>
                    <li>Email notification to registered users</li>
                    <li>In-app notification</li>
                    <li>Posting on our website</li>
                </ul>
                <p>Your continued use of the Service after changes become effective constitutes acceptance of the revised Terms. If you do not agree to the modified Terms, you must stop using the Service.</p>
            `
        },
        {
            id: 'governing-law',
            title: 'Governing Law and Disputes',
            icon: 'balance',
            content: `
                <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.</p>
                <p>Any disputes arising from these Terms or your use of the Service shall be resolved through binding arbitration in San Francisco, California, except where prohibited by law.</p>
                <p>You agree to waive any right to participate in class action lawsuits or class-wide arbitration.</p>
            `
        }
    ];
}
