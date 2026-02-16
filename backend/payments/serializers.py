from rest_framework import serializers
from .models import PricingPlan, Subscription, PaymentMethod, Transaction, Invoice


class PricingPlanSerializer(serializers.ModelSerializer):
    billing_period_display = serializers.CharField(source='get_billing_period_display', read_only=True)
    
    class Meta:
        model = PricingPlan
        fields = [
            'id', 'name', 'slug', 'description', 'price', 'billing_period',
            'billing_period_display', 'features', 'max_projects', 'max_storage_mb',
            'max_api_calls', 'is_active', 'is_popular', 'order', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class SubscriptionSerializer(serializers.ModelSerializer):
    plan_details = PricingPlanSerializer(source='plan', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    user_username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Subscription
        fields = [
            'id', 'user', 'user_username', 'plan', 'plan_details', 'status',
            'status_display', 'start_date', 'end_date', 'auto_renew',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at', 'is_active']


class PaymentMethodSerializer(serializers.ModelSerializer):
    method_type_display = serializers.CharField(source='get_method_type_display', read_only=True)
    
    class Meta:
        model = PaymentMethod
        fields = [
            'id', 'method_type', 'method_type_display', 'is_default',
            'last_four', 'card_brand', 'expiry_month', 'expiry_year', 'created_at'
        ]
        read_only_fields = ['created_at']


class TransactionSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    type_display = serializers.CharField(source='get_transaction_type_display', read_only=True)
    user_username = serializers.CharField(source='user.username', read_only=True)
    payment_method_details = PaymentMethodSerializer(source='payment_method', read_only=True)
    
    class Meta:
        model = Transaction
        fields = [
            'id', 'user', 'user_username', 'subscription', 'transaction_type',
            'type_display', 'amount', 'currency', 'status', 'status_display',
            'payment_method', 'payment_method_details', 'description',
            'failure_reason', 'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']


class InvoiceSerializer(serializers.ModelSerializer):
    transaction_details = TransactionSerializer(source='transaction', read_only=True)
    user_username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Invoice
        fields = [
            'id', 'user', 'user_username', 'transaction', 'transaction_details',
            'invoice_number', 'invoice_date', 'due_date', 'amount', 'tax_amount',
            'total_amount', 'is_paid', 'pdf_url', 'created_at'
        ]
        read_only_fields = ['invoice_date', 'created_at']


class CreateSubscriptionSerializer(serializers.Serializer):
    plan_id = serializers.IntegerField()
    payment_method_id = serializers.IntegerField(required=False)
    

class ProcessPaymentSerializer(serializers.Serializer):
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    currency = serializers.CharField(max_length=3, default='USD')
    payment_method_id = serializers.IntegerField()
    description = serializers.CharField(required=False, allow_blank=True)
