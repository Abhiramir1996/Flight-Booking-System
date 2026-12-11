from django.conf import settings
from django.db import models
from flights.models import Flight

class Booking(models.Model):
    PAYMENT_CHOICES = [
        ("PENDING", "Pending"),
        ("PAID", "Paid"),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="bookings")
    flight = models.ForeignKey(Flight, on_delete=models.PROTECT, related_name="bookings")
    booking_reference = models.CharField(max_length=12, unique=True)
    payment_status = models.CharField(max_length=10, choices=PAYMENT_CHOICES, default="PENDING")
    booking_time = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.booking_reference
