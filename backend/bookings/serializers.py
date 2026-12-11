from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    flight_number = serializers.CharField(source="flight.flight_number", read_only=True)
    airline = serializers.CharField(source="flight.airline", read_only=True)
    source = serializers.CharField(source="flight.source", read_only=True)
    destination = serializers.CharField(source="flight.destination", read_only=True)

    class Meta:
        model = Booking
        fields = ["id", "booking_reference", "flight", "flight_number", "airline",
                  "source", "destination", "payment_status", "booking_time"]
        read_only_fields = ["booking_reference", "payment_status", "booking_time"]
