from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Flight
from .serializers import FlightSerializer

class FlightListView(generics.ListAPIView):
    serializer_class = FlightSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = Flight.objects.all().order_by("departure_time")
        source = self.request.query_params.get("source")
        destination = self.request.query_params.get("destination")
        date = self.request.query_params.get("date")
        if source:
            qs = qs.filter(source__icontains=source)
        if destination:
            qs = qs.filter(destination__icontains=destination)
        if date:
            qs = qs.filter(departure_time__date=date)
        return qs
