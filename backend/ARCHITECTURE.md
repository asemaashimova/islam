# Django Backend Architecture - Technical Documentation

## 📋 Project Overview

Classical Django REST Framework backend following best practices:
- **Clean separation** between frontend and backend
- **Admin-only** data management
- **Read-only API** for frontend
- **RESTful** architecture

## 🏗️ Architecture Layers

### 1. Models Layer (`core/models.py`)

**Purpose**: Define database schema and business logic

**Models**:
- `Surah` - Quran chapters (114 surahs)
- `Prophet` - Prophet stories and information
- `Quiz` - Islamic knowledge quizzes
- `Question` - Quiz questions (ForeignKey to Quiz)
- `Hadith` - Prophet Muhammad's sayings
- `AllahName` - 99 Names of Allah
- `PrayerTime` - Prayer information
- `Story` - Islamic stories for kids
- `IslamicBasic` - Pillars, faith articles, etc.

**Key Features**:
- Proper field validation
- Ordering and metadata fields
- Clear relationships (ForeignKey)
- Admin-friendly verbose names

### 2. Serializers Layer (`core/serializers.py`)

**Purpose**: Transform models to JSON for API

**Serializers**:
- All serializers are **read-only** (`read_only_fields`)
- Clean field exposure (only necessary data)
- Nested serializers where needed (Quiz → Questions)
- Optimized for frontend consumption

**Example**:
```python
class SurahSerializer(serializers.ModelSerializer):
    class Meta:
        model = Surah
        fields = ['id', 'number', 'name', ...]
        read_only_fields = fields  # ✅ Read-only
```

### 3. Views Layer (`core/views.py`)

**Purpose**: Handle HTTP requests and return responses

**ViewSets** (all `ReadOnlyModelViewSet`):
- `SurahViewSet` - GET only
- `ProphetViewSet` - GET only
- `QuizViewSet` - GET only (with filtering)
- `HadithViewSet` - GET only
- etc.

**Features**:
- Search functionality
- Filtering by category, difficulty, etc.
- Ordering capabilities
- Pagination (100 items per page)

**Permissions**: `AllowAny` (public read access)

### 4. URLs Layer (`core/urls.py`)

**Purpose**: RESTful routing

**Endpoints**:
```
GET /api/surahs/          → List all surahs
GET /api/surahs/{id}/     → Get specific surah
GET /api/prophets/        → List all prophets
GET /api/prophets/{id}/   → Get specific prophet
GET /api/quizzes/         → List quizzes
GET /api/quizzes/{id}/    → Quiz with questions
GET /api/hadiths/         → List hadiths
GET /api/allah-names/     → 99 Names
GET /api/prayers/         → Prayer data
GET /api/stories/         → Islamic stories
GET /api/basics/          → Islamic basics
```

### 5. Admin Layer (`core/admin.py`)

**Purpose**: Full CRUD interface for data management

**Admin Features**:
- List display with key fields
- Search functionality
- Filters (category, difficulty, etc.)
- Inline editing (Questions inside Quiz)
- Fieldsets for organized forms
- Custom actions

**Access**: Only authenticated admin users

## 🔒 Security & Permissions

### Frontend Users
- **Read-only** access via API
- No authentication required
- Cannot modify data

### Admin Users
- **Full CRUD** access via Django Admin
- Must authenticate
- Can create, edit, delete all data

### CORS Settings
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # Vite dev server
]
```

## 📊 Data Flow

```
┌─────────────┐
│   Frontend  │
│  (React)    │
└──────┬──────┘
       │
       │ GET /api/surahs/
       ▼
┌─────────────┐
│   DRF API   │
│  (ViewSet)  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Serializer  │
│  (to JSON)  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Models    │
│ (Database)  │
└─────────────┘
       ▲
       │
┌──────┴──────┐
│ Django Admin│
│   (CRUD)    │
└─────────────┘
```

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your settings
```

### 3. Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Create Superuser
```bash
python manage.py createsuperuser
```

### 5. Run Server
```bash
python manage.py runserver
```

### 6. Access Points
- **API**: http://localhost:8000/api/
- **Admin**: http://localhost:8000/admin/

## 🎯 Best Practices Followed

✅ **Separation of Concerns**: Each layer has one responsibility  
✅ **DRY Principle**: No code duplication  
✅ **RESTful Design**: Standard HTTP methods and URLs  
✅ **Read-Only API**: Frontend cannot modify data  
✅ **Admin Panel**: Centralized data management  
✅ **Type Safety**: Model field validators  
✅ **Documentation**: Clear docstrings  
✅ **CORS**: Proper frontend-backend communication  
✅ **Pagination**: Efficient data loading  
✅ **Search & Filters**: Better UX  

## 🔄 Adding New Features

### To Add New Model:

1. **Create Model** in `models.py`
```python
class NewModel(models.Model):
    name = models.CharField(max_length=100)
```

2. **Create Serializer** in `serializers.py`
```python
class NewModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewModel
        fields = ['id', 'name']
        read_only_fields = fields
```

3. **Create ViewSet** in `views.py`
```python
class NewModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = NewModel.objects.all()
    serializer_class = NewModelSerializer
```

4. **Register in URLs** in `urls.py`
```python
router.register(r'new-models', NewModelViewSet)
```

5. **Register in Admin** in `admin.py`
```python
@admin.register(NewModel)
class NewModelAdmin(admin.ModelAdmin):
    list_display = ['name']
```

6. **Run Migrations**
```bash
python manage.py makemigrations
python manage.py migrate
```

## 📝 Notes

- **Database**: SQLite (development), PostgreSQL (production)
- **Media Files**: Stored in `media/` directory
- **Static Files**: Collected to `staticfiles/`
- **Timezone**: UTC
- **Language**: English (can be changed)

## 🔗 Frontend Integration

Frontend makes API calls:
```javascript
// Example: Fetch all surahs
fetch('http://localhost:8000/api/surahs/')
  .then(res => res.json())
  .then(data => console.log(data))
```

Backend returns clean JSON:
```json
{
  "count": 114,
  "results": [
    {
      "id": 1,
      "number": 1,
      "name": "Al-Fatihah",
      "name_arabic": "الفاتحة",
      ...
    }
  ]
}
```

## 🎓 Conclusion

This backend follows **classical Django REST Framework** patterns:
- Clean architecture
- Scalable structure
- Professional code quality
- Easy to maintain and extend
- Complete separation from frontend
