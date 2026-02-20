import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-privacy',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './privacy.component.html',
    styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {
    lastUpdated = 'February 19, 2026';

    sections = [
        {
            id: 'information-we-collect',
            title: 'Information We Collect',
            icon: 'storage',
            content: [
                {
                    subtitle: 'Personal Information',
                    text: 'When you use IDazzle, we may collect personal information including your name, email address, and profile photo. This information is used to provide personalized beauty recommendations and improve your experience.'
                },
                {
                    subtitle: 'Face Analysis Data',
                    text: 'Our AI analyzes facial features from photos you upload. This analysis includes facial structure, skin tone assessment, and feature identification. Importantly, your facial images are processed securely and are not stored on our servers after analysis unless you explicitly choose to save them to your profile.'
                },
                {
                    subtitle: 'Usage Information',
                    text: 'We collect information about how you interact with our service, including features used, products viewed, and recommendations received. This helps us improve our AI algorithms and provide better personalized suggestions.'
                },
                {
                    subtitle: 'Device Information',
                    text: 'We automatically collect certain information about your device, including browser type, operating system, device identifiers, and mobile network information. This data helps us optimize performance and troubleshoot issues.'
                }
            ]
        },
        {
            id: 'how-we-use-information',
            title: 'How We Use Your Information',
            icon: 'settings_suggest',
            content: [
                {
                    subtitle: 'Provide Services',
                    text: 'We use your information to deliver personalized beauty analysis, product recommendations, and virtual try-on experiences. Your facial analysis data powers our AI to give you accurate, tailored suggestions.'
                },
                {
                    subtitle: 'Improve Our Technology',
                    text: 'Aggregated and anonymized data helps us train and improve our AI models, making our recommendations more accurate and useful for all users.'
                },
                {
                    subtitle: 'Communication',
                    text: 'With your consent, we may send you personalized beauty tips, product recommendations, and updates about new features. You can opt out of marketing communications at any time.'
                },
                {
                    subtitle: 'Security and Safety',
                    text: 'We use your information to detect and prevent fraud, abuse, and security issues. This protects both you and our community of users.'
                }
            ]
        },
        {
            id: 'data-security',
            title: 'Data Security',
            icon: 'security',
            content: [
                {
                    subtitle: 'Encryption',
                    text: 'All data transmitted between your device and our servers is encrypted using industry-standard TLS 1.3 encryption. Your stored data is protected with AES-256 encryption at rest.'
                },
                {
                    subtitle: 'Access Controls',
                    text: 'Access to personal data is strictly limited to authorized personnel who require it for legitimate business purposes. We conduct regular security audits and penetration testing.'
                },
                {
                    subtitle: 'Data Retention',
                    text: 'Facial analysis images are processed in real-time and are not permanently stored unless you save them to your profile. Account data is retained while your account is active and for a limited period after account deletion for legal compliance.'
                },
                {
                    subtitle: 'Third-Party Security',
                    text: 'We carefully vet all third-party service providers and require them to maintain appropriate security standards. We do not sell your personal information to third parties.'
                }
            ]
        },
        {
            id: 'your-rights',
            title: 'Your Rights and Choices',
            icon: 'gavel',
            content: [
                {
                    subtitle: 'Access and Portability',
                    text: 'You have the right to request a copy of your personal data in a machine-readable format. You can access most of this information directly through your account settings.'
                },
                {
                    subtitle: 'Correction and Deletion',
                    text: 'You can update, correct, or delete your personal information at any time through your account settings. You may also request complete account deletion, which will remove all your data from our systems.'
                },
                {
                    subtitle: 'Opt-Out Rights',
                    text: 'You can opt out of marketing communications, personalized advertising, and certain data collection practices. Visit your privacy settings to manage your preferences.'
                },
                {
                    subtitle: 'Do Not Track',
                    text: 'We respond to Do Not Track signals in accordance with applicable laws. You can also manage tracking through your browser settings.'
                }
            ]
        },
        {
            id: 'cookies',
            title: 'Cookies and Tracking',
            icon: 'cookie',
            content: [
                {
                    subtitle: 'Essential Cookies',
                    text: 'We use essential cookies to maintain your login session, remember your preferences, and provide core functionality. These cookies are necessary for the service to work properly.'
                },
                {
                    subtitle: 'Analytics Cookies',
                    text: 'We use analytics cookies to understand how users interact with our service. This helps us improve features and fix issues. You can opt out of analytics tracking in your settings.'
                },
                {
                    subtitle: 'Advertising Cookies',
                    text: 'With your consent, we may use advertising cookies to show you relevant beauty product recommendations. We do not share your personal information with advertisers.'
                }
            ]
        },
        {
            id: 'children',
            title: 'Children\'s Privacy',
            icon: 'child_care',
            content: [
                {
                    subtitle: 'Age Restrictions',
                    text: 'IDazzle is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us immediately.'
                },
                {
                    subtitle: 'Parental Consent',
                    text: 'For users between 13 and 18, we recommend parental guidance when using our service. Parents or guardians can contact us to request deletion of their child\'s information.'
                }
            ]
        },
        {
            id: 'updates',
            title: 'Policy Updates',
            icon: 'update',
            content: [
                {
                    subtitle: 'Notification of Changes',
                    text: 'We may update this privacy policy from time to time. We will notify you of significant changes via email or in-app notification. Continued use of our service after changes constitutes acceptance of the updated policy.'
                },
                {
                    subtitle: 'Version History',
                    text: 'Previous versions of this privacy policy are available upon request. The effective date at the top of this policy indicates when the current version took effect.'
                }
            ]
        }
    ];
}
