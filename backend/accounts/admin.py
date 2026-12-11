from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("Account approval", {"fields": ("approval_status",)}),
    )
    list_display = ("username", "email", "approval_status", "is_staff")
    list_filter = ("approval_status", "is_staff")
