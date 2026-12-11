import secrets
from django.db import transaction
from rest_framework import generics, serializers
from rest_framework.permissions import IsAuthenticated
from .models import Booking
from .serializers import BookingSerializer
from flights.models import Flight

class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user).select_related("flight")

    @transaction.atomic
    def perform_create(self, serializer):
        flight_id = self.request.data.get("flight")
        try:
            flight = Flight.objects.select_for_update().get(pk=flight_id)
        except (Flight.DoesNotExist, ValueError, TypeError):
            raise serializers.ValidationError({"flight": "Flight not found."})

        if flight.status == "CANCELLED":
            raise serializers.ValidationError("This flight is cancelled.")
        if flight.available_seats < 1:
            raise serializers.ValidationError("No seats are available.")

        flight.available_seats -= 1
        flight.save(update_fields=["available_seats"])
        reference = secrets.token_hex(5).upper()
        serializer.save(user=self.request.user, flight=flight, booking_reference=reference)
