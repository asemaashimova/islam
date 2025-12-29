/**
 * Register Component - Мисал
 * Жаңы колдонуучу каттоо
 */

import React, { useState } from 'react';
import { useAsyncAPI } from '../api/hooks';
import { authAPI } from '../api/services';
import type { RegisterData } from '../api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';

const RegisterExample: React.FC = () => {
  const { loading, error, execute } = useAsyncAPI(authAPI.register);
  const [formData, setFormData] = useState<RegisterData>({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    full_name: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Password текшерүү
    if (formData.password !== formData.password_confirm) {
      alert('Сыр сөздөр дал келген жок!');
      return;
    }

    try {
      await execute(formData);
      // Каттоо ийгиликтүү болсо
      alert('Каттоо ийгиликтүү! Эми кире аласыз.');
      window.location.href = '/login';
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Каттоо</CardTitle>
          <CardDescription>Жаңы аккаунт түзүңүз</CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>
                {error.message}
                {error.details && (
                  <ul className="mt-2 list-disc list-inside">
                    {Object.entries(error.details).map(([key, messages]) => (
                      <li key={key}>
                        <strong>{key}:</strong> {Array.isArray(messages) ? messages.join(', ') : messages}
                      </li>
                    ))}
                  </ul>
                )}
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="full_name">Толук аты</Label>
              <Input
                id="full_name"
                name="full_name"
                type="text"
                value={formData.full_name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div>
              <Label htmlFor="username">Колдонуучу аты</Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div>
              <Label htmlFor="password">Сыр сөз</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={8}
                disabled={loading}
              />
            </div>

            <div>
              <Label htmlFor="password_confirm">Сыр сөздү кайталаңыз</Label>
              <Input
                id="password_confirm"
                name="password_confirm"
                type="password"
                value={formData.password_confirm}
                onChange={handleChange}
                required
                minLength={8}
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Каттолууда...' : 'Каттоо'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterExample;
