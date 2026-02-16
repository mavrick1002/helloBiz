from django.contrib import admin
from .models import PricingPlan, Subscription, PaymentMethod, Transaction, Invoice


@admin.register(PricingPlan)
class PricingPlanAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'billing_period', 'is_active', 'is_popular', 'order']
    list_filter = ['is_active', 'billing_period', 'is_popular']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['order', 'price']


@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    list_display = ['user', 'plan', 'status', 'start_date', 'end_date', 'auto_renew']
    list_filter = ['status', 'auto_renew', 'plan']
    search_fields = ['user__username', 'user__email']
    date_hierarchy = 'created_at'
    raw_id_fields = ['user', 'plan']


@admin.register(PaymentMethod)
class PaymentMethodAdmin(admin.ModelAdmin):
    list_display = ['user', 'method_type', 'last_four', 'card_brand', 'is_default']
    list_filter = ['method_type', 'is_default', 'card_brand']
    search_fields = ['user__username', 'user__email', 'last_four']
    raw_id_fields = ['user']


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ['user', 'amount', 'currency', 'transaction_type', 'status', 'created_at']
    list_filter = ['status', 'transaction_type', 'currency']
    search_fields = ['user__username', 'user__email', 'stripe_payment_intent_id']
    date_hierarchy = 'created_at'
    raw_id_fields = ['user', 'subscription', 'payment_method']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ['invoice_number', 'user', 'amount', 'total_amount', 'is_paid', 'invoice_date']
    list_filter = ['is_paid']
    search_fields = ['invoice_number', 'user__username', 'user__email']
    date_hierarchy = 'invoice_date'
    raw_id_fields = ['user', 'transaction']
    readonly_fields = ['invoice_date', 'created_at']
