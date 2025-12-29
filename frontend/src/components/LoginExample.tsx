/**
 * Login Component - Мисал
 * JWT Authentication менен Login жасоо
 */

import React, { useState } from 'react';
import { useAsyncAPI } from '../api/hooks';
import { authAPI } from '../api/services';
import type { LoginCredentials } from '../api/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';

const LoginExample: React.FC = () => {
  const { loading, error, execute } = useAsyncAPI(authAPI.login);
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await execute(credentials);
      // Login ийгиликтүү болсо, башка бетке өтүү
      window.location.href = '/profile';
    } catch (err) {
      // Error автоматтык көрсөтүлөт
      console.error('Login failed:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Кирүү</CardTitle>
          <CardDescription>Өз аккаунтуңузга кириңиз</CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username">Колдонуучу аты</Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={credentials.username}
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
                value={credentials.password}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Кирүүдө...' : 'Кирүү'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginExample;
