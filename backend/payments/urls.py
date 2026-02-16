from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PricingPlanViewSet, SubscriptionViewSet, PaymentMethodViewSet,
    TransactionViewSet, InvoiceViewSet
)

router = DefaultRouter()
router.register('plans', PricingPlanViewSet, basename='pricing-plan')
router.register('subscriptions', SubscriptionViewSet, basename='subscription')
router.register('payment-methods', PaymentMethodViewSet, basename='payment-method')
router.register('transactions', TransactionViewSet, basename='transaction')
router.register('invoices', InvoiceViewSet, basename='invoice')

urlpatterns = [
    path('', include(router.urls)),
]
