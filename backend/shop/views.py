from rest_framework import generics
from .models import Product, Order
from .serializers import ProductSerializer, OrderSerializer

# Create your views here.


class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer


class OrderCreate(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

    def perform_create(self, serializer):
        product = serializer.validated_data['product']
        quantity = serializer.validated_data['quantity']
        serializer.save(total=product.price * quantity)
