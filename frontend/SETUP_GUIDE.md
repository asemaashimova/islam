# 🚀 Frontend Setup Quick Guide

## Орнотуу

```bash
cd frontend

# Packages орнотуу
npm install

# Axios орнотуу (керек болсо)
npm install axios

# Development server иштетүү
npm run dev
```

## .env жөндөө

`.env` файл түзүңүз:

```env
VITE_API_URL=http://localhost:8000/api
```

## Компоненттерди колдонуу

### 1. Login компоненти

```tsx
import LoginExample from './components/LoginExample';

function App() {
  return <LoginExample />;
}
```

### 2. Register компоненти

```tsx
import RegisterExample from './components/RegisterExample';

function App() {
  return <RegisterExample />;
}
```

### 3. User Profile компоненти

```tsx
import UserProfileExample from './components/UserProfileExample';

function App() {
  return <UserProfileExample />;
}
```

## API Functions колдонуу

```tsx
import { authAPI, profileAPI, contentAPI } from './api/services';
import { useUserProfile, useAPI, useAsyncAPI } from './api/hooks';

// Hook менен
const { profile, loading, error } = useUserProfile();

// Түз API call
const profile = await profileAPI.getMyProfile();
const surahs = await contentAPI.getSurahs();
```

## Структура

```
src/
├── api/
│   ├── axios.ts        - Axios configuration
│   ├── services.ts     - API functions
│   ├── hooks.ts        - React hooks
│   └── types.ts        - TypeScript types
└── components/
    ├── LoginExample.tsx
    ├── RegisterExample.tsx
    └── UserProfileExample.tsx
```
