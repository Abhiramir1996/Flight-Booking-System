from django.db import models

class Flight(models.Model):
    STATUS_CHOICES = [
        ("ON_TIME", "On time"),
        ("DELAYED", "Delayed"),
        ("CANCELLED", "Cancelled"),
    ]
    flight_number = models.CharField(max_length=20, unique=True)
    airline = models.CharField(max_length=100)
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    departure_time = models.DateTimeField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    total_seats = models.PositiveIntegerField(default=100)
    available_seats = models.PositiveIntegerField(default=100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="ON_TIME")

    def __str__(self):
        return f"{self.flight_number} - {self.source} to {self.destination}"
