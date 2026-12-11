from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("booking_reference", "user", "flight", "payment_status", "booking_time")
    list_filter = ("payment_status",)
    search_fields = ("booking_reference", "user__username")
