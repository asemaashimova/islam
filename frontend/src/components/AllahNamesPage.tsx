/**
 * Allah Names Page - Аллахтын 99 ысымы
 */

import React, { useState } from 'react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Input } from './ui/input';

const AllahNamesPage: React.FC = () => {
  const { data: names, loading, error } = useAPI(
    () => contentAPI.getAllahNames(),
    []
  );
  
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNames = names?.filter((name: any) =>
    name.name_transliteration.toLowerCase().includes(searchTerm.toLowerCase()) ||
    name.name_translation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    name.meaning.toLowerCase().includes(searchTerm.toLowerCase())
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
          Аллахтын 99 Ысымы
        </h1>
        <p className="text-gray-600 mb-6">
          Асма уль-Хусна - Аллахтын гөзөл ысымдары
        </p>
        
        <div className="max-w-md mx-auto">
          <Input
            type="text"
            placeholder="Издөө..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredNames?.map((name: any) => (
          <Card key={name.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-3xl text-emerald-700 mb-2">
                    {name.name_arabic}
                  </CardTitle>
                  <CardDescription className="text-lg font-semibold">
                    {name.name_transliteration}
                  </CardDescription>
                </div>
                <div className="bg-emerald-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold">
                  {name.number}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                    Котормосу
                  </h3>
                  <p className="text-lg font-semibold text-gray-800">
                    {name.name_translation}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                    Маанилүүлүгү
                  </h3>
                  <p className="text-gray-700">
                    {name.meaning}
                  </p>
                </div>

                <div className="pt-3 border-t">
                  <p className="text-sm text-gray-600 italic">
                    {name.explanation}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredNames?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Табылган жок</p>
        </div>
      )}
    </div>
  );
};

export default AllahNamesPage;
