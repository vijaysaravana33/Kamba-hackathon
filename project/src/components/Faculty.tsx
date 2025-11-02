import { useEffect, useState } from 'react';
import { supabase, type Faculty } from '../lib/supabase';
import { Mail, Phone, Award } from 'lucide-react';

export function Faculty() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const { data, error } = await supabase
          .from('faculty')
          .select('*')
          .order('order_position', { ascending: true });

        if (error) throw error;
        setFaculty(data || []);
      } catch (error) {
        console.error('Error fetching faculty:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, []);

  return (
    <section id="faculty" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Our Faculty</h2>
          <p className="text-xl text-gray-600">Experienced educators dedicated to student excellence</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="h-40 bg-gradient-to-br from-blue-400 to-cyan-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                    👨‍🏫
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    {member.title}
                  </p>
                  <p className="text-sm text-gray-500 mb-3">{member.department}</p>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{member.bio}</p>

                  <div className="space-y-2 text-sm border-t pt-4">
                    {member.email && (
                      <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                        <Mail className="w-4 h-4" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    )}
                    {member.phone && (
                      <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                        <Phone className="w-4 h-4" />
                        {member.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
