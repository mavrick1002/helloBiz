from django.core.management.base import BaseCommand
from payments.models import PricingPlan
from content.models import LandingPageSection, Feature, Testimonial, FAQ
from decimal import Decimal


class Command(BaseCommand):
    help = 'Initialize sample pricing plans and content'

    def handle(self, *args, **kwargs):
        self.stdout.write('Creating pricing plans...')
        
        # Create pricing plans
        plans = [
            {
                'name': 'Starter',
                'slug': 'starter',
                'description': 'Perfect for individuals and small projects',
                'price': Decimal('9.99'),
                'billing_period': 'monthly',
                'features': ['5 Projects', '1GB Storage', '10,000 API Calls/month', 'Email Support'],
                'max_projects': 5,
                'max_storage_mb': 1000,
                'max_api_calls': 10000,
                'is_active': True,
                'order': 1
            },
            {
                'name': 'Professional',
                'slug': 'professional',
                'description': 'Best for growing businesses',
                'price': Decimal('29.99'),
                'billing_period': 'monthly',
                'features': ['25 Projects', '10GB Storage', '100,000 API Calls/month', 'Priority Support', 'Advanced Analytics'],
                'max_projects': 25,
                'max_storage_mb': 10000,
                'max_api_calls': 100000,
                'is_active': True,
                'is_popular': True,
                'order': 2
            },
            {
                'name': 'Enterprise',
                'slug': 'enterprise',
                'description': 'For large organizations',
                'price': Decimal('99.99'),
                'billing_period': 'monthly',
                'features': ['Unlimited Projects', '100GB Storage', 'Unlimited API Calls', '24/7 Support', 'Custom Integration', 'Dedicated Manager'],
                'max_projects': 999999,
                'max_storage_mb': 100000,
                'max_api_calls': 999999999,
                'is_active': True,
                'order': 3
            }
        ]
        
        for plan_data in plans:
            plan, created = PricingPlan.objects.get_or_create(
                slug=plan_data['slug'],
                defaults=plan_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created plan: {plan.name}'))
            else:
                self.stdout.write(f'  Plan already exists: {plan.name}')
        
        # Create sample features
        self.stdout.write('\nCreating features...')
        features = [
            {'title': 'Lightning Fast', 'description': 'Blazing fast performance for your applications', 'icon': '⚡', 'order': 1},
            {'title': 'Secure', 'description': 'Enterprise-grade security for your data', 'icon': '🔒', 'order': 2},
            {'title': 'Scalable', 'description': 'Scale effortlessly as you grow', 'icon': '📈', 'order': 3},
            {'title': '24/7 Support', 'description': 'Round-the-clock customer support', 'icon': '💬', 'order': 4},
            {'title': 'Easy Integration', 'description': 'Simple APIs and SDKs', 'icon': '🔌', 'order': 5},
            {'title': 'Analytics', 'description': 'Comprehensive insights and reporting', 'icon': '📊', 'order': 6},
        ]
        
        for feat_data in features:
            feat, created = Feature.objects.get_or_create(
                title=feat_data['title'],
                defaults=feat_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created feature: {feat.title}'))
        
        # Create sample testimonials
        self.stdout.write('\nCreating testimonials...')
        testimonials = [
            {
                'author_name': 'John Smith',
                'author_title': 'CEO',
                'author_company': 'Tech Solutions Inc',
                'content': 'HelloBIZ transformed how we manage our business. The platform is intuitive and powerful.',
                'rating': 5,
                'order': 1
            },
            {
                'author_name': 'Sarah Johnson',
                'author_title': 'Product Manager',
                'author_company': 'Innovation Labs',
                'content': 'Best decision we made this year. The ROI has been incredible!',
                'rating': 5,
                'order': 2
            },
            {
                'author_name': 'Michael Chen',
                'author_title': 'Founder',
                'author_company': 'StartupXYZ',
                'content': 'As a startup, HelloBIZ gave us the tools to compete with bigger players.',
                'rating': 5,
                'order': 3
            }
        ]
        
        for test_data in testimonials:
            test, created = Testimonial.objects.get_or_create(
                author_name=test_data['author_name'],
                defaults=test_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created testimonial: {test.author_name}'))
        
        # Create FAQs
        self.stdout.write('\nCreating FAQs...')
        faqs = [
            {
                'question': 'How do I get started?',
                'answer': 'Simply sign up for an account, choose your plan, and follow our quick start guide.',
                'category': 'Getting Started',
                'order': 1
            },
            {
                'question': 'Can I change my plan later?',
                'answer': 'Yes! You can upgrade or downgrade your plan at any time from your dashboard.',
                'category': 'Billing',
                'order': 2
            },
            {
                'question': 'Is my data secure?',
                'answer': 'Absolutely. We use industry-standard encryption and security practices to protect your data.',
                'category': 'Security',
                'order': 3
            },
            {
                'question': 'What payment methods do you accept?',
                'answer': 'We accept all major credit cards, PayPal, and bank transfers for enterprise plans.',
                'category': 'Billing',
                'order': 4
            }
        ]
        
        for faq_data in faqs:
            faq, created = FAQ.objects.get_or_create(
                question=faq_data['question'],
                defaults=faq_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created FAQ: {faq.question}'))
        
        self.stdout.write(self.style.SUCCESS('\n✅ Sample data creation complete!'))
