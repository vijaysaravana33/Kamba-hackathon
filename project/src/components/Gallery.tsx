import { useEffect, useState } from 'react';
import { supabase, type Gallery } from '../lib/supabase';
import { X } from 'lucide-react';

export function Gallery() {
  const [gallery, setGallery] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<Gallery | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data, error } = await supabase
          .from('gallery')
          .select('*')
          .order('order_position', { ascending: true });

        if (error) throw error;
        setGallery(data || []);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const categoryEmojis: Record<string, string> = {
    Campus: '🏫',
    Sports: '⚽',
    Facilities: '🔬',
    Events: '🎉',
    Academic: '📚',
    Other: '📷',
  };

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Photo Gallery</h2>
          <p className="text-xl text-gray-600">Capturing moments of excellence and achievement</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((item) => {
                const emoji = categoryEmojis[item.category] || categoryEmojis.Other;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedImage(item)}
                    className="group relative h-64 rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                      {emoji}
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <h3 className="text-white font-bold text-lg">{item.title}</h3>
                      <p className="text-white/80 text-sm">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedImage && (
              <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in">
                <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto relative">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="h-64 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-8xl">
                    {categoryEmojis[selectedImage.category] || categoryEmojis.Other}
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h2>
                    <p className="text-gray-600">{selectedImage.description}</p>
                    <div className="mt-4 pt-4 border-t">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {selectedImage.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
