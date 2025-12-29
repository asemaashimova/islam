# 🏗️ АРХИТЕКТУРА ДИАГРАММАСЫ

## Система архитектурасынын толук көрүнүшү

```
┌──────────────────────────────────────────────────────────────────────────┐
│                          FRONTEND (React + TypeScript)                    │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐     │
│  │  Components     │    │   React Hooks   │    │   API Services  │     │
│  ├─────────────────┤    ├─────────────────┤    ├─────────────────┤     │
│  │ LoginExample    │───▶│ useUserProfile()│───▶│  authAPI        │     │
│  │ RegisterExample │    │ useAPI()        │    │  profileAPI     │     │
│  │ UserProfile     │    │ useAsyncAPI()   │    │  contentAPI     │     │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘     │
│           │                      │                       │               │
│           └──────────────────────┴───────────────────────┘               │
│                                  │                                       │
│                    ┌─────────────▼──────────────┐                       │
│                    │   Axios Instance            │                       │
│                    │  (JWT Interceptors)         │                       │
│                    └─────────────┬───────────────┘                       │
│                                  │                                       │
└──────────────────────────────────┼───────────────────────────────────────┘
                                   │
                      HTTP Requests │ (JSON + JWT)
                                   │
┌──────────────────────────────────▼───────────────────────────────────────┐
│                                                                           │
│                    ┌──────────────────────────┐                          │
│                    │   CORS Middleware        │                          │
│                    └──────────┬───────────────┘                          │
│                               │                                           │
│                    ┌──────────▼───────────────┐                          │
│                    │   JWT Authentication     │                          │
│                    │   (SimpleJWT)            │                          │
│                    └──────────┬───────────────┘                          │
│                               │                                           │
│  ┌─────────────────┬──────────▼──────────┬─────────────────┐            │
│  │   URL Router    │    ViewSets         │   Serializers   │            │
│  ├─────────────────┼─────────────────────┼─────────────────┤            │
│  │ /auth/login/    │  UserProfileViewSet │  UserSerializer │            │
│  │ /auth/refresh/  │  SurahViewSet       │  ProfileSerializer          │
│  │ /profiles/me/   │  ProphetViewSet     │  RegisterSerializer         │
│  │ /surahs/        │  QuizViewSet        │  SurahSerializer           │
│  └─────────────────┴─────────────────────┴─────────────────┘            │
│                               │                                           │
│                    ┌──────────▼───────────────┐                          │
│                    │      Django ORM          │                          │
│                    └──────────┬───────────────┘                          │
│                               │                                           │
├──────────────────────────────────────────────────────────────────────────┤
│                          BACKEND (Django + DRF)                           │
└──────────────────────────────┬───────────────────────────────────────────┘
                               │
                    ┌──────────▼───────────────┐
                    │      Database            │
                    │   (SQLite/PostgreSQL)    │
                    │                          │
                    │  Tables:                 │
                    │  - auth_user             │
                    │  - core_userprofile      │
                    │  - core_surah            │
                    │  - core_prophet          │
                    │  - authtoken_token       │
                    └──────────────────────────┘
```

---

## 📡 API Request Flow

```
1. USER ACTION (Frontend)
   │
   ├─▶ User clicks "Login" button
   │
   └─▶ LoginExample component
       │
       └─▶ authAPI.login({ username, password })
           │
           └─▶ axios.post('/api/auth/login/')
               │
               ├─▶ [Request Interceptor]
               │   └─▶ No token needed (public endpoint)
               │
               └─▶ HTTP POST Request
                   ↓
                   
2. BACKEND PROCESSING (Django)
   │
   ├─▶ CORS Middleware ✓
   │
   ├─▶ URL Router → TokenObtainPairView
   │
   ├─▶ Validate credentials
   │
   ├─▶ Generate JWT tokens
   │   ├─▶ access_token (60 min)
   │   └─▶ refresh_token (7 days)
   │
   └─▶ Return JSON response
       ↓
       
3. RESPONSE HANDLING (Frontend)
   │
   ├─▶ [Response Interceptor]
   │   └─▶ No error → proceed
   │
   ├─▶ authAPI stores tokens
   │   ├─▶ localStorage.setItem('access_token')
   │   └─▶ localStorage.setItem('refresh_token')
   │
   └─▶ Component receives success
       │
       └─▶ Redirect to /profile
```

---

## 🔐 Authentication Flow

```
┌─────────────┐
│   Login     │
│   Page      │
└──────┬──────┘
       │
       ▼
┌────────────────────────────────┐
│  POST /api/auth/login/         │
│  { username, password }        │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  Django authenticates          │
│  Returns: { access, refresh }  │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  Frontend stores tokens        │
│  in localStorage               │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  All future requests include:  │
│  Authorization: Bearer {token} │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  Token expires after 60 min    │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  Axios interceptor detects     │
│  401 Unauthorized              │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  Auto refresh using            │
│  refresh_token                 │
└──────┬─────────────────────────┘
       │
       ▼
┌────────────────────────────────┐
│  New access_token received     │
│  Request retried automatically │
└────────────────────────────────┘
```

---

## 📂 File Structure Flow

```
USER INTERACTION
    │
    ▼
COMPONENTS
    │
    ├─▶ UserProfileExample.tsx
    ├─▶ LoginExample.tsx
    └─▶ RegisterExample.tsx
         │
         ▼
HOOKS
    │
    ├─▶ useUserProfile()
    ├─▶ useAPI()
    └─▶ useAsyncAPI()
         │
         ▼
API SERVICES
    │
    ├─▶ authAPI.login()
    ├─▶ profileAPI.getMyProfile()
    └─▶ contentAPI.getSurahs()
         │
         ▼
AXIOS INSTANCE
    │
    ├─▶ Request Interceptor (Add JWT)
    ├─▶ HTTP Request
    └─▶ Response Interceptor (Refresh token)
         │
         ▼
DJANGO BACKEND
    │
    ├─▶ URL Routing
    ├─▶ ViewSets
    ├─▶ Serializers
    └─▶ Models
         │
         ▼
DATABASE
```

---

## 🔄 Data Flow Example: Get User Profile

```
1. Component Mount
   UserProfileExample.tsx renders
   │
   └─▶ useUserProfile() hook called
       │
       └─▶ useEffect triggers fetchProfile()
           │
           └─▶ profileAPI.getMyProfile()
               │
               └─▶ axiosInstance.get('/profiles/me/')
                   │
                   ├─▶ [Request Interceptor]
                   │   └─▶ Add: Authorization: Bearer {access_token}
                   │
                   └─▶ HTTP GET Request
                       ↓

2. Backend Processing
   CORS Check ✓
   │
   └─▶ JWT Authentication
       │
       └─▶ Validate token
           │
           ├─▶ Valid → Proceed
           │
           └─▶ UserProfileViewSet.me()
               │
               └─▶ UserProfile.objects.get(user=request.user)
                   │
                   └─▶ UserProfileSerializer(profile)
                       │
                       └─▶ Return JSON
                           ↓

3. Frontend Response
   [Response Interceptor]
   │
   └─▶ Status 200 OK
       │
       └─▶ setProfile(data)
           │
           └─▶ Component re-renders
               │
               └─▶ Display profile data
```

---

## 🎯 Security Layers

```
┌──────────────────────────────────┐
│  1. HTTPS (Production)           │
└──────────────┬───────────────────┘
               │
┌──────────────▼───────────────────┐
│  2. CORS Headers                 │
│     - Allowed Origins            │
│     - Credentials Support        │
└──────────────┬───────────────────┘
               │
┌──────────────▼───────────────────┐
│  3. JWT Authentication           │
│     - Token Verification         │
│     - User Authorization         │
└──────────────┬───────────────────┘
               │
┌──────────────▼───────────────────┐
│  4. DRF Permissions              │
│     - IsAuthenticated            │
│     - IsAuthenticatedOrReadOnly  │
└──────────────┬───────────────────┘
               │
┌──────────────▼───────────────────┐
│  5. Django ORM                   │
│     - SQL Injection Protection   │
│     - Query Optimization         │
└──────────────────────────────────┘
```

---

## 📊 Component Hierarchy

```
App
│
├── LoginExample
│   ├── Card (UI)
│   ├── Input (UI)
│   └── Button (UI)
│   └── useAsyncAPI(authAPI.login)
│
├── RegisterExample
│   ├── Card (UI)
│   ├── Input (UI)
│   └── Button (UI)
│   └── useAsyncAPI(authAPI.register)
│
└── UserProfileExample
    ├── Card (UI)
    ├── Avatar Display
    ├── Stats Display
    │   ├── completed_surahs
    │   ├── completed_quizzes
    │   ├── prayer_streak
    │   └── total_points
    ├── Edit Form
    │   ├── Input fields
    │   └── Submit button
    └── useUserProfile()
        ├── profile data
        ├── loading state
        ├── error state
        └── updateProfile()
```

---

Бул диаграмма толук системанын иштөө принцибин көрсөтөт! 🎉
