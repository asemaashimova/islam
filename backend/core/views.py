"""
API Views using Django REST Framework ViewSets
All endpoints are READ-ONLY for frontend
"""

from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    UserProfile,
    Surah, Prophet, Quiz, Hadith, AllahName, 
    PrayerTime, Story, IslamicBasic,
    HeroSection, TeamMember, VideoContent, ImageGallery,
    SiteSettings, MotivationalQuote
)
from .serializers import (
    UserProfileSerializer, UserRegistrationSerializer,
    SurahSerializer, ProphetSerializer, QuizSerializer, QuizListSerializer,
    HadithSerializer, AllahNameSerializer, PrayerTimeSerializer,
    StorySerializer, IslamicBasicSerializer,
    HeroSectionSerializer, TeamMemberSerializer, VideoContentSerializer,
    ImageGallerySerializer, SiteSettingsSerializer, MotivationalQuoteSerializer
)


class UserProfileViewSet(viewsets.ModelViewSet):
    """
    API endpoint for User Profiles
    
    GET /api/profiles/ - List all profiles (admin only)
    GET /api/profiles/me/ - Get current user's profile
    PUT /api/profiles/me/ - Update current user's profile
    POST /api/profiles/register/ - Register new user
    """
    queryset = UserProfile.objects.select_related('user').all()
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter queryset based on user"""
        if self.request.user.is_staff:
            return self.queryset
        return self.queryset.filter(user=self.request.user)
    
    @action(detail=False, methods=['get', 'put', 'patch'], permission_classes=[IsAuthenticated])
    def me(self, request):
        """Get or update current user's profile"""
        try:
            profile = UserProfile.objects.get(user=request.user)
        except UserProfile.DoesNotExist:
            return Response(
                {'error': 'Profile not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if request.method == 'GET':
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        
        # PUT or PATCH
        serializer = self.get_serializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def register(self, request):
        """Register new user with profile"""
        serializer = UserRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Get profile
        profile = UserProfile.objects.get(user=user)
        profile_serializer = UserProfileSerializer(profile, context={'request': request})
        
        return Response(
            profile_serializer.data,
            status=status.HTTP_201_CREATED
        )


class SurahViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Quran Surahs
    
    GET /api/surahs/ - List all surahs
    GET /api/surahs/{id}/ - Get specific surah
    """
    queryset = Surah.objects.all()
    serializer_class = SurahSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'name_arabic', 'name_translation']
    ordering_fields = ['number']
    ordering = ['number']


class ProphetViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Prophets
    
    GET /api/prophets/ - List all prophets
    GET /api/prophets/{id}/ - Get specific prophet
    """
    queryset = Prophet.objects.all()
    serializer_class = ProphetSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'name_arabic', 'title']
    ordering_fields = ['order', 'name']
    ordering = ['order']


class QuizViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Quizzes
    
    GET /api/quizzes/ - List all quizzes (lightweight)
    GET /api/quizzes/{id}/ - Get quiz with all questions
    """
    queryset = Quiz.objects.filter(is_active=True).prefetch_related('questions')
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'difficulty']
    search_fields = ['title', 'description']
    
    def get_serializer_class(self):
        """Use different serializers for list and detail views"""
        if self.action == 'list':
            return QuizListSerializer
        return QuizSerializer


class HadithViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Hadiths
    
    GET /api/hadiths/ - List all hadiths
    GET /api/hadiths/{id}/ - Get specific hadith
    """
    queryset = Hadith.objects.all()
    serializer_class = HadithSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['authenticity', 'source', 'topic']
    search_fields = ['text_translation', 'topic', 'narrator']


class AllahNameViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for 99 Names of Allah
    
    GET /api/allah-names/ - List all names
    GET /api/allah-names/{id}/ - Get specific name
    """
    queryset = AllahName.objects.all()
    serializer_class = AllahNameSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name_transliteration', 'name_translation', 'meaning']
    ordering_fields = ['number']
    ordering = ['number']


class PrayerTimeViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Prayer Times
    
    GET /api/prayers/ - List all prayers
    GET /api/prayers/{id}/ - Get specific prayer
    """
    queryset = PrayerTime.objects.all()
    serializer_class = PrayerTimeSerializer
    permission_classes = [AllowAny]
    ordering = ['order']


class StoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Islamic Stories
    
    GET /api/stories/ - List all stories
    GET /api/stories/{id}/ - Get specific story
    """
    queryset = Story.objects.all()
    serializer_class = StorySerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'is_featured']
    search_fields = ['title', 'summary']


class IslamicBasicViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Islamic Basics
    
    GET /api/basics/ - List all basics
    GET /api/basics/{id}/ - Get specific basic
    """
    queryset = IslamicBasic.objects.all()
    serializer_class = IslamicBasicSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category']
    search_fields = ['title', 'description']
    ordering = ['category', 'order']


class HeroSectionViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Hero Section
    
    GET /api/hero/ - Get active hero section
    """
    queryset = HeroSection.objects.filter(is_active=True)
    serializer_class = HeroSectionSerializer
    permission_classes = [AllowAny]


class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Team Members
    
    GET /api/team/ - List all team members
    GET /api/team/{id}/ - Get specific team member
    """
    queryset = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer
    permission_classes = [AllowAny]
    ordering = ['order']


class VideoContentViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Video Content
    
    GET /api/videos/ - List all videos
    GET /api/videos/{id}/ - Get specific video
    """
    queryset = VideoContent.objects.all()
    serializer_class = VideoContentSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'is_featured']
    search_fields = ['title', 'description']


class ImageGalleryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Image Gallery
    
    GET /api/images/ - List all images
    GET /api/images/{id}/ - Get specific image
    """
    queryset = ImageGallery.objects.all()
    serializer_class = ImageGallerySerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['category', 'is_featured']
    search_fields = ['title', 'description']


class SiteSettingsViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Site Settings
    
    GET /api/settings/ - Get site settings
    """
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer
    permission_classes = [AllowAny]


class MotivationalQuoteViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for Motivational Quotes
    
    GET /api/quotes/ - List all quotes
    GET /api/quotes/{id}/ - Get specific quote
    """
    queryset = MotivationalQuote.objects.filter(is_active=True)
    serializer_class = MotivationalQuoteSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ['quote', 'author', 'category']
