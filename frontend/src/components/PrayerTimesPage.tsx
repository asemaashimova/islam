/**
 * Prayer Times Page - Намаз убактылары
 */

import React from 'react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';

const PrayerTimesPage: React.FC = () => {
  const { data: prayers, loading, error } = useAPI(
    () => contentAPI.getPrayerTimes(),
    []
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Жүктөлүүдө...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-emerald-700 mb-2">
          Намаз убактылары
        </h1>
        <p className="text-gray-600">
          Беш убакыт намаздын маалыматтары
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {prayers?.map((prayer: any) => (
          <Card key={prayer.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-2xl text-emerald-700">
                {prayer.name_arabic}
              </CardTitle>
              <CardDescription className="text-lg capitalize">
                {prayer.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-1">Сүннөт:</h3>
                  <p className="text-gray-600">{prayer.description}</p>
                </div>

                <div className="flex justify-between items-center bg-emerald-50 p-3 rounded">
                  <span className="font-semibold">Ракааттар:</span>
                  <span className="text-2xl font-bold text-emerald-600">
                    {prayer.rakats}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-1">Маанилүүлүгү:</h3>
                  <p className="text-gray-600">{prayer.significance}</p>
                </div>

                {prayer.best_practices && (
                  <div className="bg-yellow-50 p-3 rounded">
                    <h3 className="font-semibold text-yellow-700 mb-1">
                      Адабы:
                    </h3>
                    <p className="text-gray-700 text-sm">{prayer.best_practices}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PrayerTimesPage;
