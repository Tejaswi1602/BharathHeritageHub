import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Filter, X, Plane } from 'lucide-react';

export default function Monuments() {
  const [monuments, setMonuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonument, setSelectedMonument] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/monuments')
      .then(res => res.json())
      .then(data => {
        setMonuments(data);
        setLoading(false);
      });
  }, []);

  const filteredMonuments = monuments.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#f5f2ed] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-serif font-bold text-[#1a1a1a] mb-4">Heritage Sites</h1>
          <p className="text-[#1a1a1a]/60 max-w-2xl mx-auto">
            Explore the architectural marvels and historical landmarks that define the rich heritage of Bharat.
          </p>
        </header>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-[#1a1a1a]/5 focus:ring-2 focus:ring-[#5A5A40] outline-none"
            />
          </div>
          <button className="flex items-center space-x-2 px-6 py-4 bg-white rounded-2xl border border-[#1a1a1a]/5 hover:bg-gray-50 transition-all">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonuments.map((monument, idx) => (
            <motion.div
              key={monument.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#1a1a1a]/5 group hover:shadow-2xl transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={monument.image_url}
                  alt={monument.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Verified
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center text-[#5A5A40] text-sm mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{monument.location}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1a1a1a] mb-3">{monument.name}</h3>
                <p className="text-[#1a1a1a]/60 text-sm line-clamp-3 mb-6 leading-relaxed">
                  {monument.description}
                </p>
                <button 
                  onClick={() => setSelectedMonument(monument)}
                  className="w-full py-3 rounded-xl border border-[#5A5A40] text-[#5A5A40] font-medium hover:bg-[#5A5A40] hover:text-white transition-all"
                >
                  Explore Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMonument && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setSelectedMonument(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>

              <div className="overflow-y-auto">
                <div className="relative h-80">
                  <img
                    src={selectedMonument.image_url}
                    alt={selectedMonument.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <div className="flex items-center text-white/80 text-sm mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{selectedMonument.location}</span>
                    </div>
                    <h2 className="text-4xl font-serif font-bold">{selectedMonument.name}</h2>
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  <section>
                    <h3 className="text-xl font-serif font-bold text-[#1a1a1a] mb-4 flex items-center">
                      <span className="mr-2">🏛</span> About the Site
                    </h3>
                    <p className="text-[#1a1a1a]/70 leading-relaxed whitespace-pre-line">
                      {selectedMonument.description}
                    </p>
                  </section>

                  {selectedMonument.travel_info && (
                    <section className="bg-[#f5f2ed] p-6 rounded-2xl">
                      <h3 className="text-xl font-serif font-bold text-[#1a1a1a] mb-4 flex items-center">
                        <Plane className="h-5 w-5 mr-2 text-[#5A5A40]" />
                        How to Travel
                      </h3>
                      <p className="text-[#1a1a1a]/70 leading-relaxed whitespace-pre-line">
                        {selectedMonument.travel_info}
                      </p>
                    </section>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
