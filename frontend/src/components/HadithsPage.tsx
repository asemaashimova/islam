/**
 * Hadiths Page - Хадистер
 */

import React from 'react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';

const HadithsPage: React.FC = () => {
  const { data: hadiths, loading, error } = useAPI(
    () => contentAPI.getHadiths(),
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

  const getAuthenticityBadge = (authenticity: string) => {
    const badges: Record<string, { label: string; variant: any }> = {
      sahih: { label: 'Сахих', variant: 'default' },
      hasan: { label: 'Хасан', variant: 'secondary' },
      daif: { label: 'Даиф', variant: 'outline' }
    };
    return badges[authenticity] || { label: authenticity, variant: 'outline' };
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-emerald-700 mb-2">
          Хадистер
        </h1>
        <p className="text-gray-600">
          Пайгамбарыбыздын (с.а.в.) сүннөтү
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {hadiths?.map((hadith: any) => (
          <Card key={hadith.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{hadith.topic}</CardTitle>
                  <CardDescription className="flex items-center gap-2 flex-wrap">
                    <span>{hadith.narrator}</span>
                    <span className="text-gray-400">•</span>
                    <span>{hadith.source}</span>
                    {hadith.reference && (
                      <>
                        <span className="text-gray-400">•</span>
                        <span>{hadith.reference}</span>
                      </>
                    )}
                  </CardDescription>
                </div>
                <Badge variant={getAuthenticityBadge(hadith.authenticity).variant}>
                  {getAuthenticityBadge(hadith.authenticity).label}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Arabic Text */}
              <div className="bg-amber-50 p-4 rounded-lg">
                <p className="text-2xl text-right leading-loose" dir="rtl">
                  {hadith.text_arabic}
                </p>
              </div>

              {/* Translation */}
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="text-lg text-gray-800 leading-relaxed">
                  <span className="text-emerald-700 font-semibold">Котормосу: </span>
                  "{hadith.text_translation}"
                </p>
              </div>

              {/* Context/Explanation */}
              {hadith.context && (
                <div className="border-l-4 border-emerald-600 pl-4">
                  <p className="text-gray-700 italic">
                    {hadith.context}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {hadiths?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Хадистер жок</p>
        </div>
      )}
    </div>
  );
};

export default HadithsPage;
