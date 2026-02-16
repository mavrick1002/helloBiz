"""
Payment Gateway Service
This provides an interface for payment processing that can be easily swapped
with real payment gateways like Stripe, PayPal, etc.
"""

from abc import ABC, abstractmethod
from decimal import Decimal
from typing import Dict, Any
import uuid
from datetime import datetime, timedelta


class PaymentGatewayInterface(ABC):
    """Abstract base class for payment gateway implementations"""
    
    @abstractmethod
    def create_payment_intent(self, amount: Decimal, currency: str, metadata: Dict) -> Dict[str, Any]:
        """Create a payment intent"""
        pass
    
    @abstractmethod
    def confirm_payment(self, payment_intent_id: str) -> Dict[str, Any]:
        """Confirm a payment"""
        pass
    
    @abstractmethod
    def refund_payment(self, payment_id: str, amount: Decimal) -> Dict[str, Any]:
        """Refund a payment"""
        pass
    
    @abstractmethod
    def create_subscription(self, customer_id: str, price_id: str) -> Dict[str, Any]:
        """Create a subscription"""
        pass
    
    @abstractmethod
    def cancel_subscription(self, subscription_id: str) -> Dict[str, Any]:
        """Cancel a subscription"""
        pass
    
    @abstractmethod
    def add_payment_method(self, customer_id: str, payment_data: Dict) -> Dict[str, Any]:
        """Add a payment method"""
        pass


class DummyPaymentGateway(PaymentGatewayInterface):
    """
    Dummy payment gateway for testing and development
    Replace this with real gateway implementation in production
    """
    
    def create_payment_intent(self, amount: Decimal, currency: str, metadata: Dict) -> Dict[str, Any]:
        """Create a dummy payment intent"""
        payment_intent_id = f"pi_dummy_{uuid.uuid4().hex[:16]}"
        return {
            'id': payment_intent_id,
            'amount': float(amount),
            'currency': currency,
            'status': 'requires_confirmation',
            'client_secret': f"secret_{uuid.uuid4().hex}",
            'metadata': metadata,
            'created': datetime.now().isoformat()
        }
    
    def confirm_payment(self, payment_intent_id: str) -> Dict[str, Any]:
        """Confirm a dummy payment - always succeeds in dummy mode"""
        return {
            'id': payment_intent_id,
            'status': 'succeeded',
            'charge_id': f"ch_dummy_{uuid.uuid4().hex[:16]}",
            'confirmed_at': datetime.now().isoformat()
        }
    
    def refund_payment(self, payment_id: str, amount: Decimal) -> Dict[str, Any]:
        """Process a dummy refund"""
        return {
            'id': f"re_dummy_{uuid.uuid4().hex[:16]}",
            'payment_id': payment_id,
            'amount': float(amount),
            'status': 'succeeded',
            'created': datetime.now().isoformat()
        }
    
    def create_subscription(self, customer_id: str, price_id: str) -> Dict[str, Any]:
        """Create a dummy subscription"""
        subscription_id = f"sub_dummy_{uuid.uuid4().hex[:16]}"
        return {
            'id': subscription_id,
            'customer_id': customer_id,
            'price_id': price_id,
            'status': 'active',
            'current_period_start': datetime.now().isoformat(),
            'current_period_end': (datetime.now() + timedelta(days=30)).isoformat(),
            'created': datetime.now().isoformat()
        }
    
    def cancel_subscription(self, subscription_id: str) -> Dict[str, Any]:
        """Cancel a dummy subscription"""
        return {
            'id': subscription_id,
            'status': 'canceled',
            'canceled_at': datetime.now().isoformat()
        }
    
    def add_payment_method(self, customer_id: str, payment_data: Dict) -> Dict[str, Any]:
        """Add a dummy payment method"""
        pm_id = f"pm_dummy_{uuid.uuid4().hex[:16]}"
        return {
            'id': pm_id,
            'customer_id': customer_id,
            'type': payment_data.get('type', 'card'),
            'card': {
                'brand': payment_data.get('card_brand', 'visa'),
                'last4': payment_data.get('last_four', '4242'),
                'exp_month': payment_data.get('exp_month', 12),
                'exp_year': payment_data.get('exp_year', 2025)
            },
            'created': datetime.now().isoformat()
        }


class StripePaymentGateway(PaymentGatewayInterface):
    """
    Stripe payment gateway implementation
    Uncomment and implement when integrating with Stripe
    """
    
    def __init__(self, api_key: str):
        # import stripe
        # stripe.api_key = api_key
        # self.stripe = stripe
        pass
    
    def create_payment_intent(self, amount: Decimal, currency: str, metadata: Dict) -> Dict[str, Any]:
        # Implement Stripe payment intent creation
        raise NotImplementedError("Stripe integration not yet implemented")
    
    def confirm_payment(self, payment_intent_id: str) -> Dict[str, Any]:
        # Implement Stripe payment confirmation
        raise NotImplementedError("Stripe integration not yet implemented")
    
    def refund_payment(self, payment_id: str, amount: Decimal) -> Dict[str, Any]:
        # Implement Stripe refund
        raise NotImplementedError("Stripe integration not yet implemented")
    
    def create_subscription(self, customer_id: str, price_id: str) -> Dict[str, Any]:
        # Implement Stripe subscription creation
        raise NotImplementedError("Stripe integration not yet implemented")
    
    def cancel_subscription(self, subscription_id: str) -> Dict[str, Any]:
        # Implement Stripe subscription cancellation
        raise NotImplementedError("Stripe integration not yet implemented")
    
    def add_payment_method(self, customer_id: str, payment_data: Dict) -> Dict[str, Any]:
        # Implement Stripe payment method addition
        raise NotImplementedError("Stripe integration not yet implemented")


# Factory function to get the appropriate payment gateway
def get_payment_gateway() -> PaymentGatewayInterface:
    """
    Returns the configured payment gateway instance
    Switch between DummyPaymentGateway and real gateway here
    """
    # For now, return dummy gateway
    # In production, check settings and return appropriate gateway:
    # from django.conf import settings
    # if settings.PAYMENT_GATEWAY == 'stripe':
    #     return StripePaymentGateway(settings.STRIPE_API_KEY)
    # else:
    #     return DummyPaymentGateway()
    
    return DummyPaymentGateway()
