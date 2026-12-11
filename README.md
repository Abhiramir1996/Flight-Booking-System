# Simple Flight Booking System

Beginner-friendly Django REST Framework + React starter project.

## Features
- User registration (new accounts are Pending)
- Admin approval/rejection through Django Admin
- JWT login (only approved users can log in)
- Flight listing/search
- Book a flight and view My Bookings
- Admin manages flights through Django Admin
- SQLite database for easy local setup

## Requirements
- Python 3.10+
- Node.js LTS and npm

## Backend setup (Windows)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations accounts flights bookings
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open http://127.0.0.1:8000/admin/ and log in.
In **Users**, change a registered user's `approval_status` to `APPROVED`.
Add flights under **Flights**.

## Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## First use
1. Register in the React app.
2. Log in to Django Admin and approve the new user.
3. Log in through the React app.
4. Search flights and book one.
5. View the booking in My Bookings.

## API endpoints
- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/token/refresh/`
- `GET /api/flights/`
- `GET /api/flights/?source=DEL&destination=COK&date=2026-12-20`
- `POST /api/bookings/` (JSON: `{"flight": 1}`)
- `GET /api/bookings/`

All endpoints except registration and login require JWT authentication, except flight listing is public.

## Notes
This is an educational starter project. Payment is not connected to a real payment provider.
