# 🔗 Django + React: REST API Integration (Толук архитектура)

## 📦 Жаратылган файлдар

### Backend (Django):
```
backend/
├── requirements.txt                     # ✅ JWT, CORS кошулду
├── config/
│   ├── settings.py                      # ✅ JWT, CORS жөндөөлөрү
│   └── urls.py                          # ✅ Auth endpoints
├── core/
│   ├── models.py                        # ✅ UserProfile модели
│   ├── serializers.py                   # ✅ User serializers
│   ├── views.py                         # ✅ UserProfile ViewSet
│   ├── urls.py                          # ✅ Profiles маршруту
│   └── admin.py                         # ✅ Admin конфигурация
└── SETUP_GUIDE.md                       # ✅ Backend setup guide
```

### Frontend (React):
```
frontend/
├── package.json                         # ✅ axios кошулду
├── .env                                 # ✅ API URL конфигурация
├── .env.example                         # ✅ .env мисалы
├── src/
│   ├── api/
│   │   ├── axios.ts                     # ✅ JWT interceptors
│   │   ├── services.ts                  # ✅ API functions
│   │   ├── hooks.ts                     # ✅ React hooks
│   │   └── types.ts                     # ✅ TypeScript типтер
│   ├── components/
│   │   ├── UserProfileExample.tsx       # ✅ Profile компоненти
│   │   ├── LoginExample.tsx             # ✅ Login компоненти
│   │   └── RegisterExample.tsx          # ✅ Register компоненти
│   └── vite-env.d.ts                    # ✅ Vite type definitions
└── SETUP_GUIDE.md                       # ✅ Frontend setup guide
```

### Documentation:
```
INTEGRATION_GUIDE.md                     # ✅ Толук интеграция гиди
```

---

## 🎯 Негизги өзгөчөлүктөр

### 1️⃣ Backend (Django DRF)

✅ **JWT Authentication:**
- SimpleJWT менен толук authentication
- Access token (60 мүнөт)
- Refresh token (7 күн)
- Token автоматтык жаңыртуу

✅ **CORS Configuration:**
- Frontend'ден бардык request'терге уруксат
- Credentials колдоо

✅ **UserProfile API:**
- `GET /api/profiles/me/` - Колдонуучу профили
- `PUT/PATCH /api/profiles/me/` - Профилди жаңыртуу
- `POST /api/profiles/register/` - Жаңы колдонуучу

### 2️⃣ Frontend (React + TypeScript)

✅ **Axios Configuration:**
- JWT токенди автоматтык жөнөтүү
- Refresh token логикасы
- Error handling

✅ **React Hooks:**
- `useUserProfile()` - Auto-fetch profile
- `useAPI()` - Generic API hook
- `useAsyncAPI()` - Manual trigger

✅ **Components:**
- LoginExample - JWT authentication
- RegisterExample - User registration
- UserProfileExample - CRUD operations

---

## 🚀 Кантип иштетүү

### 1. Backend Setup

```bash
cd backend

# Packages орнотуу
pip install -r requirements.txt

# Migrations
python manage.py makemigrations
python manage.py migrate

# Superuser
python manage.py createsuperuser

# Run
python manage.py runserver
```

### 2. Frontend Setup

```bash
cd frontend

# Packages орнотуу
npm install

# Run
npm run dev
```

### 3. Тестирлөө

1. **Backend admin:** http://localhost:8000/admin/
2. **Frontend:** http://localhost:5173
3. **API Root:** http://localhost:8000/api/

---

## 💡 Колдонуу мисалы

### Толук Flow: Login → Profile алуу → Жаңыртуу

```tsx
import { authAPI, profileAPI } from './api/services';
import { useUserProfile } from './api/hooks';

// 1. Login
const login = async () => {
  await authAPI.login({
    username: 'admin',
    password: 'password123'
  });
  // Токендер автоматтык сакталат
};

// 2. Profile компонентте
function ProfilePage() {
  const { profile, loading, error, updateProfile } = useUserProfile();
  
  if (loading) return <div>Жүктөлүүдө...</div>;
  if (error) return <div>Каталык: {error.message}</div>;
  
  return (
    <div>
      <h1>{profile?.full_name}</h1>
      <p>Упайлар: {profile?.total_points}</p>
      
      <button onClick={() => updateProfile({ bio: 'Жаңы био' })}>
        Жаңыртуу
      </button>
    </div>
  );
}
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login/` - Login (access & refresh tokens)
- `POST /api/auth/refresh/` - Refresh token
- `POST /api/auth/verify/` - Verify token

### User Profile
- `GET /api/profiles/me/` - Учурдагы profile
- `PUT/PATCH /api/profiles/me/` - Profile жаңыртуу
- `POST /api/profiles/register/` - Каттоо

### Islamic Content (Read-only)
- `GET /api/surahs/` - Бардык сүрөлөр
- `GET /api/prophets/` - Бардык пайгамбарлар
- `GET /api/quizzes/` - Бардык викториналар

---

## 🔒 Коопсуздук

### Loading & Error States
```tsx
const { data, loading, error } = useUserProfile();

// Loading state
if (loading) return <Spinner />;

// Error state
if (error) return <Alert>{error.message}</Alert>;

// Success state
return <div>{data?.full_name}</div>;
```

### JWT Auto-refresh
- Токен мөөнөтү бүткөндө автоматтык жаңыртылат
- Refresh token жараксыз болсо login бетине багыттайт
- Бардык request'тер кезекте күтөт

---

## 📚 Кошумча ресурстар

- [Backend Setup Guide](backend/SETUP_GUIDE.md)
- [Frontend Setup Guide](frontend/SETUP_GUIDE.md)
- [Integration Guide](INTEGRATION_GUIDE.md)

---

## ✅ Баары даяр!

Азыр сизде толук иштеген Django + React интеграция бар:

1. ✅ JWT Authentication
2. ✅ Auto refresh tokens
3. ✅ CORS жөндөөлөрү
4. ✅ User Profile CRUD
5. ✅ Loading & Error states
6. ✅ TypeScript types
7. ✅ React hooks
8. ✅ Example components

Баарын package'лерди орнотуп, migrations иштетип, server'лерди жүргүзсөңүз болот! 🚀
