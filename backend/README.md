# Backend - Islamic Spiritual Design API

Classical Django REST Framework backend for Islamic educational platform.

## Architecture

```
backend/
├── manage.py
├── requirements.txt
├── config/              # Main project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── core/                # Main application
    ├── models.py        # Data models
    ├── serializers.py   # DRF serializers
    ├── views.py         # API views
    ├── urls.py          # API routes
    └── admin.py         # Admin configuration
```

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

3. Create superuser:
```bash
python manage.py createsuperuser
```

4. Run server:
```bash
python manage.py runserver
```

## API Endpoints

- `GET /api/surahs/` - List all Surahs
- `GET /api/surahs/<id>/` - Get specific Surah
- `GET /api/prophets/` - List all Prophets
- `GET /api/prophets/<id>/` - Get specific Prophet
- `GET /api/quizzes/` - List all Quizzes
- `GET /api/hadiths/` - List all Hadiths
- `GET /api/allah-names/` - List Allah's names
- `GET /api/prayers/` - Prayer time data

## Admin Panel

Access at: `http://localhost:8000/admin/`

All data management is done through Django Admin only.
