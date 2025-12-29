/**
 * Gallery Page - Сүрөттөр галереясы
 */

import React, { useState } from 'react';
import { useAPI } from '../api/hooks';
import { contentAPI } from '../api/services';
import { Card, CardContent } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';

const GalleryPage: React.FC = () => {
  const { data: images, loading, error } = useAPI(
    () => contentAPI.getImages(),
    []
  );
  
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Баары' },
    { value: 'mosques', label: 'Мечиттер' },
    { value: 'art', label: 'Искусство' },
    { value: 'calligraphy', label: 'Каллиграфия' },
    { value: 'nature', label: 'Жаратылыш' },
  ];

  const filteredImages = filter === 'all'
    ? images
    : images?.filter((img: any) => img.category === filter);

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
          Сүрөттөр галереясы
        </h1>
        <p className="text-gray-600 mb-6">
          Исламдык искусство жана архитектура
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat.value}
              variant={filter === cat.value ? 'default' : 'outline'}
              className="cursor-pointer px-4 py-2"
              onClick={() => setFilter(cat.value)}
            >
              {cat.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredImages?.map((image: any) => (
          <Card
            key={image.id}
            className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setSelectedImage(image)}
          >
            <div className="relative aspect-square bg-gray-200">
              {image.image ? (
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <svg
                    className="w-16 h-16 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-800 line-clamp-1">
                {image.title}
              </h3>
              {image.description && (
                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                  {image.description}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredImages?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Сүрөттөр жок</p>
        </div>
      )}

      {/* Image Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedImage?.title}</DialogTitle>
            <DialogDescription>{selectedImage?.description}</DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            {selectedImage?.image && (
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GalleryPage;
