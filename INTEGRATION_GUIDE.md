# 🔗 Django Backend + React Frontend Integration Guide

## 📋 Мазмуну

1. [Backend жөндөөлөрү](#backend-жөндөөлөрү)
2. [Frontend жөндөөлөрү](#frontend-жөндөөлөрү)
3. [API Endpoints](#api-endpoints)
4. [Колдонуу мисалдары](#колдонуу-мисалдары)
5. [Тестирлөө](#тестирлөө)

---

## 🔧 Backend жөндөөлөрү

### 1. Package'лерди орнотуу

```bash
cd backend
pip install -r requirements.txt
```

### 2. Database Migration'дер

```bash
python manage.py makemigrations
python manage.py migrate
```

### 3. Superuser түзүү

```bash
python manage.py createsuperuser
```

### 4. Backend иштетүү

```bash
python manage.py runserver
```

Backend: http://localhost:8000

---

## ⚛️ Frontend жөндөөлөрү

### 1. Package'лерди орнотуу

```bash
cd frontend
npm install axios
```

### 2. .env файлын жөндөө

`.env` файлын түзүп, төмөнкүнү кошуңуз:

```env
VITE_API_URL=http://localhost:8000/api
```

### 3. Frontend иштетүү

```bash
npm run dev
```

Frontend: http://localhost:5173

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Описание | Authentication |
|--------|----------|----------|---------------|
| POST | `/api/auth/login/` | Login (JWT токен алуу) | ❌ No |
| POST | `/api/auth/refresh/` | Refresh token жаңыртуу | ❌ No |
| POST | `/api/auth/verify/` | Token текшерүү | ❌ No |

### User Profile

| Method | Endpoint | Описание | Authentication |
|--------|----------|----------|---------------|
| GET | `/api/profiles/me/` | Колдонуучунун профилин алуу | ✅ Yes |
| PUT/PATCH | `/api/profiles/me/` | Профилди жаңыртуу | ✅ Yes |
| POST | `/api/profiles/register/` | Жаңы колдонуучу каттоо | ❌ No |

### Islamic Content

| Method | Endpoint | Описание | Authentication |
|--------|----------|----------|---------------|
| GET | `/api/surahs/` | Бардык сүрөлөрдү алуу | ❌ No |
| GET | `/api/surahs/{id}/` | Конкреттүү сүрөнү алуу | ❌ No |
| GET | `/api/prophets/` | Бардык пайгамбарларды алуу | ❌ No |
| GET | `/api/prophets/{id}/` | Конкреттүү пайгамбарды алуу | ❌ No |

---

## 💡 Колдонуу мисалдары

### 1. Login жасоо

```typescript
import { authAPI } from './api/services';

const handleLogin = async () => {
  try {
    const response = await authAPI.login({
      username: 'myusername',
      password: 'mypassword'
    });
    
    console.log('Login successful!');
    // Токендер автоматтык сакталат
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### 2. Профилди алуу

```typescript
import { useUserProfile } from './api/hooks';

function MyComponent() {
  const { profile, loading, error } = useUserProfile();
  
  if (loading) return <div>Жүктөлүүдө...</div>;
  if (error) return <div>Каталык: {error.message}</div>;
  
  return (
    <div>
      <h1>{profile?.full_name}</h1>
      <p>Упайлар: {profile?.total_points}</p>
    </div>
  );
}
```

### 3. Профилди жаңыртуу

```typescript
import { profileAPI } from './api/services';

const handleUpdate = async () => {
  try {
    const updated = await profileAPI.updateMyProfile({
      full_name: 'Жаңы аты',
      bio: 'Биография'
    });
    
    console.log('Updated:', updated);
  } catch (error) {
    console.error('Update failed:', error);
  }
};
```

### 4. Сүрөлөрдү алуу (Authentication керек эмес)

```typescript
import { contentAPI } from './api/services';
import { useAPI } from './api/hooks';

function SurahsList() {
  const { data: surahs, loading, error } = useAPI(
    () => contentAPI.getSurahs(),
    []
  );
  
  if (loading) return <div>Жүктөлүүдө...</div>;
  if (error) return <div>Каталык: {error.message}</div>;
  
  return (
    <ul>
      {surahs?.map(surah => (
        <li key={surah.id}>{surah.name}</li>
      ))}
    </ul>
  );
}
```

---

## 🧪 Тестирлөө

### Backend тестирлөө (Django Admin аркылуу)

1. http://localhost:8000/admin/ ачыңыз
2. Superuser менен кириңиз
3. UserProfile моделине маалымат кошуңуз

### API тестирлөө (Postman же curl)

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password"}'

# Profile алуу (токен менен)
curl -X GET http://localhost:8000/api/profiles/me/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Frontend тестирлөө

1. Frontend иштетиңиз: `npm run dev`
2. `UserProfileExample` компонентин чакырыңыз
3. Browser console'да Network tab'ды текшериңиз

---

## 🔒 Коопсуздук эскертмелер

### Production үчүн:

1. **Backend .env:**
```env
DEBUG=False
SECRET_KEY=your-very-secure-random-key
ALLOWED_HOSTS=yourdomain.com
```

2. **CORS жөндөөлөрү:**
```python
CORS_ALLOWED_ORIGINS = [
    "https://yourdomain.com",
]
```

3. **JWT токен мөөнөтү:**
- Access token: 60 мүнөт (учурда)
- Refresh token: 7 күн (учурда)
- Production'до кыскартса болот

---

## 📂 Файл структурасы

```
islam/
├── backend/
│   ├── core/
│   │   ├── models.py          # UserProfile модели
│   │   ├── serializers.py      # Serializer'лер
│   │   ├── views.py            # API ViewSet'тер
│   │   └── urls.py             # API маршруттары
│   ├── config/
│   │   ├── settings.py         # JWT, CORS жөндөөлөрү
│   │   └── urls.py             # Auth endpoints
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── axios.ts        # Axios конфигурация
    │   │   ├── services.ts     # API функциялар
    │   │   ├── hooks.ts        # React hooks
    │   │   └── types.ts        # TypeScript типтер
    │   ├── components/
    │   │   └── UserProfileExample.tsx  # Мисал компонент
    │   └── vite-env.d.ts       # Vite type definitions
    └── .env
```

---

## ❓ Көп кездешүүчү суроолор

### Q: "Cannot find module 'axios'" катасы чыкса?
**A:** `npm install axios` иштетиңиз

### Q: CORS катасы чыкса?
**A:** Backend'дин `settings.py` файлында `CORS_ALLOWED_ORIGINS` текшериңиз

### Q: 401 Unauthorized катасы?
**A:** 
1. Токен туура сакталганын текшериңиз
2. Login кайра жасаңыз
3. Browser console'да Network tab'ды карап көрүңүз

### Q: Refresh token иштебей жатса?
**A:** 
1. Backend migrations иштеп жатканын текшериңиз
2. Token blacklist table түзүлгөнүн текшериңиз: `python manage.py migrate`

---

## 🎯 Кийинки кадамдар

1. ✅ Login/Register беттерин түзүү
2. ✅ Authentication state башкаруу (Context API же Redux)
3. ✅ Protected routes түзүү
4. ✅ Башка API endpoints үчүн service'лерди кошуу
5. ✅ File upload функциясын жакшыртуу
6. ✅ Error handling системасын жакшыртуу

---

## 📞 Жардам

Суроолор же көйгөйлөр бар болсо, GitHub Issues ачыңыз!
