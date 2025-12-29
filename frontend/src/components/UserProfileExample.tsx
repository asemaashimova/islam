/**
 * User Profile Component - ТОЛУК МИСАЛ
 * Backend'ден маалыматты алуу жана көрсөтүү
 */

import React, { useState } from 'react';
import { useUserProfile } from '../api/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';

const UserProfileExample: React.FC = () => {
  const { profile, loading, error, updateProfile, uploadAvatar } = useUserProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    bio: '',
    phone_number: '',
  });

  // Profile жүктөлгөндөн кийин form'го маалыматтарды толтуруу
  React.useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name,
        bio: profile.bio || '',
        phone_number: profile.phone_number || '',
      });
    }
  }, [profile]);

  // Loading state
  if (loading && !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Профил жүктөлүүдө...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>
            <strong>Каталык:</strong> {error.message}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Profile жок болсо
  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert>
          <AlertDescription>Профил табылган жок</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Form өзгөртүүлөр
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Profile жаңыртуу
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  // Avatar жүктөө
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await uploadAvatar(file);
      } catch (err) {
        console.error('Avatar upload failed:', err);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Error баннер */}
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Колдонуучу Профили</CardTitle>
          <CardDescription>@{profile.user.username}</CardDescription>
        </CardHeader>

        <CardContent>
          {/* Avatar Section */}
          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              <img
                src={profile.avatar_url || '/default-avatar.png'}
                alt={profile.full_name}
                className="w-24 h-24 rounded-full object-cover border-4 border-emerald-100"
              />
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-emerald-600 text-white p-2 rounded-full cursor-pointer hover:bg-emerald-700">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarUpload}
                    disabled={loading}
                  />
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </label>
              )}
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold">{profile.full_name}</h2>
              <p className="text-gray-600">{profile.user.email}</p>
            </div>

            {!isEditing && (
              <Button onClick={() => setIsEditing(true)} variant="outline">
                Түзөтүү
              </Button>
            )}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-emerald-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-emerald-600">{profile.completed_surahs}</div>
              <div className="text-sm text-gray-600">Сүрөлөр</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">{profile.completed_quizzes}</div>
              <div className="text-sm text-gray-600">Викториналар</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-600">{profile.prayer_streak}</div>
              <div className="text-sm text-gray-600">Намаз катары</div>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-amber-600">{profile.total_points}</div>
              <div className="text-sm text-gray-600">Упайлар</div>
            </div>
          </div>

          {/* Edit Form */}
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="full_name">Толук аты</Label>
                <Input
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone_number">Телефон номери</Label>
                <Input
                  id="phone_number"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleInputChange}
                  placeholder="+996 XXX XXX XXX"
                />
              </div>

              <div>
                <Label htmlFor="bio">Өзүңүз жөнүндө</Label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full min-h-[100px] px-3 py-2 border rounded-md"
                  placeholder="Сиз жөнүндө кыска маалымат..."
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Сакталууда...' : 'Сактоо'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  disabled={loading}
                >
                  Жокко чыгаруу
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <Label className="text-gray-600">Өзүңүз жөнүндө</Label>
                <p className="mt-1">{profile.bio || 'Маалымат жок'}</p>
              </div>

              <div>
                <Label className="text-gray-600">Телефон</Label>
                <p className="mt-1">{profile.phone_number || 'Көрсөтүлгөн жок'}</p>
              </div>

              <div>
                <Label className="text-gray-600">Каттоо датасы</Label>
                <p className="mt-1">
                  {new Date(profile.created_at).toLocaleDateString('ky-KG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfileExample;
