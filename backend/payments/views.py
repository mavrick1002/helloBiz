from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from datetime import timedelta
from decimal import Decimal

from .models import PricingPlan, Subscription, PaymentMethod, Transaction, Invoice
from .serializers import (
    PricingPlanSerializer, SubscriptionSerializer, PaymentMethodSerializer,
    TransactionSerializer, InvoiceSerializer, CreateSubscriptionSerializer,
    ProcessPaymentSerializer
)
from .gateway import get_payment_gateway
from accounts.permissions import IsAdmin, IsSuperAdmin


class PricingPlanViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing pricing plans
    - List and retrieve are public
    - Create, update, delete require admin permissions
    """
    queryset = PricingPlan.objects.filter(is_active=True)
    serializer_class = PricingPlanSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return []
        return [IsAuthenticated(), IsAdmin()]
    
    def get_queryset(self):
        if self.request.user.is_authenticated and (
            self.request.user.role in ['admin', 'super_admin']
        ):
            return PricingPlan.objects.all()
        return PricingPlan.objects.filter(is_active=True)


class SubscriptionViewSet(viewsets.ModelViewSet):
    """ViewSet for managing user subscriptions"""
    serializer_class = SubscriptionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role in ['admin', 'super_admin']:
            return Subscription.objects.all()
        return Subscription.objects.filter(user=user)
    
    @action(detail=False, methods=['post'])
    def create_subscription(self, request):
        """Create a new subscription"""
        serializer = CreateSubscriptionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        plan_id = serializer.validated_data['plan_id']
        
        try:
            plan = PricingPlan.objects.get(id=plan_id, is_active=True)
        except PricingPlan.DoesNotExist:
            return Response(
                {'error': 'Invalid pricing plan'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if user already has an active subscription
        active_sub = Subscription.objects.filter(
            user=request.user,
            status='active'
        ).first()
        
        if active_sub:
            return Response(
                {'error': 'You already have an active subscription'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create subscription using payment gateway
        gateway = get_payment_gateway()
        try:
            gateway_response = gateway.create_subscription(
                customer_id=str(request.user.id),
                price_id=plan.stripe_price_id or str(plan.id)
            )
            
            # Calculate end date based on billing period
            start_date = timezone.now()
            if plan.billing_period == 'monthly':
                end_date = start_date + timedelta(days=30)
            elif plan.billing_period == 'quarterly':
                end_date = start_date + timedelta(days=90)
            elif plan.billing_period == 'yearly':
                end_date = start_date + timedelta(days=365)
            else:  # lifetime
                end_date = None
            
            # Create subscription record
            subscription = Subscription.objects.create(
                user=request.user,
                plan=plan,
                status='active',
                start_date=start_date,
                end_date=end_date,
                stripe_subscription_id=gateway_response.get('id')
            )
            
            # Create transaction record
            Transaction.objects.create(
                user=request.user,
                subscription=subscription,
                transaction_type='subscription',
                amount=plan.price,
                status='completed',
                description=f'Subscription to {plan.name}'
            )
            
            return Response(
                SubscriptionSerializer(subscription).data,
                status=status.HTTP_201_CREATED
            )
            
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
    
    @action(detail=True, methods=['post'])
    def cancel_subscription(self, request, pk=None):
        """Cancel a subscription"""
        subscription = self.get_object()
        
        if subscription.user != request.user:
            return Response(
                {'error': 'Permission denied'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        gateway = get_payment_gateway()
        try:
            if subscription.stripe_subscription_id:
                gateway.cancel_subscription(subscription.stripe_subscription_id)
            
            subscription.status = 'cancelled'
            subscription.auto_renew = False
            subscription.save()
            
            return Response(
                SubscriptionSerializer(subscription).data,
                status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class PaymentMethodViewSet(viewsets.ModelViewSet):
    """ViewSet for managing payment methods"""
    serializer_class = PaymentMethodSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return PaymentMethod.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        # If this is set as default, unset other defaults
        if serializer.validated_data.get('is_default', False):
            PaymentMethod.objects.filter(user=self.request.user).update(is_default=False)
        
        gateway = get_payment_gateway()
        gateway_response = gateway.add_payment_method(
            customer_id=str(self.request.user.id),
            payment_data=serializer.validated_data
        )
        
        serializer.save(
            user=self.request.user,
            stripe_payment_method_id=gateway_response.get('id')
        )


class TransactionViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for viewing transaction history"""
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role in ['admin', 'super_admin']:
            return Transaction.objects.all()
        return Transaction.objects.filter(user=user)
    
    @action(detail=False, methods=['post'])
    def process_payment(self, request):
        """Process a one-time payment"""
        serializer = ProcessPaymentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        amount = serializer.validated_data['amount']
        currency = serializer.validated_data['currency']
        payment_method_id = serializer.validated_data['payment_method_id']
        description = serializer.validated_data.get('description', '')
        
        try:
            payment_method = PaymentMethod.objects.get(
                id=payment_method_id,
                user=request.user
            )
        except PaymentMethod.DoesNotExist:
            return Response(
                {'error': 'Invalid payment method'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        gateway = get_payment_gateway()
        
        try:
            # Create payment intent
            intent = gateway.create_payment_intent(
                amount=amount,
                currency=currency,
                metadata={'user_id': request.user.id}
            )
            
            # Confirm payment
            confirmation = gateway.confirm_payment(intent['id'])
            
            # Create transaction record
            transaction = Transaction.objects.create(
                user=request.user,
                transaction_type='one_time',
                amount=amount,
                currency=currency,
                status='completed' if confirmation['status'] == 'succeeded' else 'failed',
                payment_method=payment_method,
                stripe_payment_intent_id=intent['id'],
                stripe_charge_id=confirmation.get('charge_id'),
                description=description
            )
            
            return Response(
                TransactionSerializer(transaction).data,
                status=status.HTTP_201_CREATED
            )
            
        except Exception as e:
            # Create failed transaction record
            transaction = Transaction.objects.create(
                user=request.user,
                transaction_type='one_time',
                amount=amount,
                currency=currency,
                status='failed',
                payment_method=payment_method,
                description=description,
                failure_reason=str(e)
            )
            
            return Response(
                {'error': str(e), 'transaction': TransactionSerializer(transaction).data},
                status=status.HTTP_400_BAD_REQUEST
            )


class InvoiceViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for viewing invoices"""
    serializer_class = InvoiceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role in ['admin', 'super_admin']:
            return Invoice.objects.all()
        return Invoice.objects.filter(user=user)
