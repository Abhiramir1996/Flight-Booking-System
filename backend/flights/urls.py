from django.urls import path
from .views import FlightListView

urlpatterns = [
    path("", FlightListView.as_view(), name="flight-list"),
]
