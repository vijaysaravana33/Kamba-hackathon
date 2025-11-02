import { useEffect, useState } from 'react';
import { supabase, type Academic } from '../lib/supabase';
import { BookOpen, Users, Trophy } from 'lucide-react';

export function Academics() {
  const [academics, setAcademics] = useState<Academic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAcademics = async () => {
      try {
        const { data, error } = await supabase
          .from('academics')
          .select('*')
          .order('order_position', { ascending: true });

        if (error) throw error;
        setAcademics(data || []);
      } catch (error) {
        console.error('Error fetching academics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAcademics();
  }, []);

  const icons = [BookOpen, Users, Trophy, BookOpen];

  return (
    <section id="academics" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Academic Programs</h2>
          <p className="text-xl text-gray-600">Comprehensive education designed to develop critical thinking and creativity</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {academics.map((academic, index) => {
              const Icon = icons[index] || BookOpen;
              return (
                <div
                  key={academic.id}
                  className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-gray-200"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{academic.title}</h3>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3">{academic.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Grade Level:</span>
                      <span className="font-semibold text-gray-900">{academic.grade_level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Curriculum:</span>
                      <span className="font-semibold text-gray-900">{academic.curriculum}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
