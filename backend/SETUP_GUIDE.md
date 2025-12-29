# 🚀 Backend Setup Quick Guide

## Орнотуу

```bash
cd backend

# Virtual environment түзүү
python -m venv venv

# Activate
source venv/bin/activate  # macOS/Linux
# же
venv\Scripts\activate  # Windows

# Packages орнотуу
pip install -r requirements.txt

# Migrations
python manage.py makemigrations
python manage.py migrate

# Superuser түзүү
python manage.py createsuperuser

# Server иштетүү
python manage.py runserver
```

## Test Data кошуу

Django Admin: http://localhost:8000/admin/

1. Login кылыңыз
2. Core -> User Profiles -> Add
3. Маалымат толтуруңуз

## API Endpoints

- Admin: http://localhost:8000/admin/
- API Root: http://localhost:8000/api/
- Login: http://localhost:8000/api/auth/login/
- Profile: http://localhost:8000/api/profiles/me/

## Керектүү өзгөртүүлөр

`.env` файл түзүңүз:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```
