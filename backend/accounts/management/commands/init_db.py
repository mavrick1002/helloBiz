from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from dashboard.models import BusinessCategory, RotatingText, HeroSettings

User = get_user_model()


class Command(BaseCommand):
    help = 'Initialize the database with sample data'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.SUCCESS('Starting database initialization...'))

        # Create Super Admin
        if not User.objects.filter(username='superadmin').exists():
            super_admin = User.objects.create_superuser(
                username='superadmin',
                email='superadmin@hellobiz.com',
                password='admin123',
                role=User.UserRole.SUPER_ADMIN
            )
            self.stdout.write(self.style.SUCCESS(f'✓ Created Super Admin: superadmin / admin123'))
        else:
            self.stdout.write(self.style.WARNING('Super Admin already exists'))

        # Create Admin
        if not User.objects.filter(username='admin').exists():
            admin = User.objects.create_user(
                username='admin',
                email='admin@hellobiz.com',
                password='admin123',
                role=User.UserRole.ADMIN,
                is_staff=True
            )
            self.stdout.write(self.style.SUCCESS(f'✓ Created Admin: admin / admin123'))
        else:
            self.stdout.write(self.style.WARNING('Admin already exists'))

        # Create Support Staff
        if not User.objects.filter(username='support').exists():
            support = User.objects.create_user(
                username='support',
                email='support@hellobiz.com',
                password='support123',
                role=User.UserRole.SUPPORT_STAFF
            )
            self.stdout.write(self.style.SUCCESS(f'✓ Created Support Staff: support / support123'))
        else:
            self.stdout.write(self.style.WARNING('Support Staff already exists'))

        # Create Regular User
        if not User.objects.filter(username='user').exists():
            user = User.objects.create_user(
                username='user',
                email='user@hellobiz.com',
                password='user123',
                role=User.UserRole.USER
            )
            self.stdout.write(self.style.SUCCESS(f'✓ Created Regular User: user / user123'))
        else:
            self.stdout.write(self.style.WARNING('Regular User already exists'))

        # Create Business Categories
        categories = [
            {
                'name': 'Restaurant Management',
                'slug': 'restaurant-management',
                'description': 'Complete restaurant management solution with POS, inventory, and staff management',
                'icon': '🍽️',
                'redirect_url': 'https://restaurant.hellobiz.com/dashboard',
                'order': 1
            },
            {
                'name': 'Super Shop',
                'slug': 'super-shop',
                'description': 'Retail management system for super shops and convenience stores',
                'icon': '🏪',
                'redirect_url': 'https://supershop.hellobiz.com/dashboard',
                'order': 2
            },
            {
                'name': 'Pharmacy Management',
                'slug': 'pharmacy-management',
                'description': 'Pharmacy inventory and prescription management system',
                'icon': '💊',
                'redirect_url': 'https://pharmacy.hellobiz.com/dashboard',
                'order': 3
            },
            {
                'name': 'Hotel Management',
                'slug': 'hotel-management',
                'description': 'Hotel booking, room management, and guest services',
                'icon': '🏨',
                'redirect_url': 'https://hotel.hellobiz.com/dashboard',
                'order': 4
            },
            {
                'name': 'Clinic Management',
                'slug': 'clinic-management',
                'description': 'Patient management and appointment scheduling for clinics',
                'icon': '🏥',
                'redirect_url': 'https://clinic.hellobiz.com/dashboard',
                'order': 5
            },
            {
                'name': 'Education Management',
                'slug': 'education-management',
                'description': 'School and college management with student tracking',
                'icon': '🎓',
                'redirect_url': 'https://education.hellobiz.com/dashboard',
                'order': 6
            },
        ]

        for cat_data in categories:
            category, created = BusinessCategory.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created category: {category.name}'))
            else:
                self.stdout.write(self.style.WARNING(f'Category already exists: {category.name}'))

        # Create Rotating Texts
        rotating_texts = [
            {'text': 'secure scaling', 'order': 1},
            {'text': 'rapid deployment', 'order': 2},
            {'text': 'cost optimization', 'order': 3},
            {'text': 'team collaboration', 'order': 4},
            {'text': 'unified operations', 'order': 5},
        ]

        for text_data in rotating_texts:
            rotating_text, created = RotatingText.objects.get_or_create(
                text=text_data['text'],
                defaults={'order': text_data['order']}
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'✓ Created rotating text: {rotating_text.text}'))
            else:
                self.stdout.write(self.style.WARNING(f'Rotating text already exists: {rotating_text.text}'))

        # Create Hero Settings
        hero_settings = HeroSettings.load()
        self.stdout.write(self.style.SUCCESS('✓ Hero settings initialized'))

        self.stdout.write(self.style.SUCCESS('\n========================================'))
        self.stdout.write(self.style.SUCCESS('Database initialization completed!'))
        self.stdout.write(self.style.SUCCESS('========================================\n'))
        self.stdout.write(self.style.SUCCESS('Login Credentials:'))
        self.stdout.write(self.style.SUCCESS('------------------'))
        self.stdout.write(self.style.SUCCESS('Super Admin: superadmin / admin123'))
        self.stdout.write(self.style.SUCCESS('Admin: admin / admin123'))
        self.stdout.write(self.style.SUCCESS('Support: support / support123'))
        self.stdout.write(self.style.SUCCESS('User: user / user123'))
        self.stdout.write(self.style.SUCCESS('\nAll users will be automatically redirected to their respective dashboards'))
