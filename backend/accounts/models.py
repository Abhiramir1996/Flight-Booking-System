from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    APPROVAL_CHOICES = [
        ("PENDING", "Pending"),
        ("APPROVED", "Approved"),
        ("REJECTED", "Rejected"),
    ]
    email = models.EmailField(unique=True)
    approval_status = models.CharField(
        max_length=10, choices=APPROVAL_CHOICES, default="PENDING"
    )

    def __str__(self):
        return self.username
