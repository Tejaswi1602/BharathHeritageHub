import { motion } from 'motion/react';
import { ArrowRight, Landmark, Map, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-[#f5f2ed]">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/india/1920/1080"
            alt="Indian Heritage"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f5f2ed] via-[#f5f2ed]/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#1a1a1a] leading-tight">
              Discover the <span className="text-[#5A5A40]">Soul</span> of Bharat
            </h1>
            <p className="mt-6 text-xl text-[#1a1a1a]/70 leading-relaxed">
              Embark on a journey through time. Explore ancient monuments, vibrant traditions, and the rich cultural tapestry of India.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/monuments"
                className="bg-[#5A5A40] text-white px-8 py-4 rounded-full font-medium flex items-center space-x-2 hover:bg-[#4a4a35] transition-all"
              >
                <span>Explore Monuments</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/tours"
                className="bg-white text-[#1a1a1a] border border-[#1a1a1a]/10 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all"
              >
                Virtual Tours
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Landmark, title: 'Historical Sites', desc: 'Detailed guides to India\'s most iconic monuments.' },
            { icon: Map, title: 'Virtual Tours', desc: 'Immersive 360° experiences from the comfort of your home.' },
            { icon: BookOpen, title: 'Cultural Articles', desc: 'Deep dives into festivals, art forms, and traditions.' },
            { icon: Users, title: 'Community', desc: 'Connect with fellow heritage enthusiasts and experts.' },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-[#1a1a1a]/5 hover:shadow-xl transition-all"
            >
              <feature.icon className="h-12 w-12 text-[#5A5A40] mb-6" />
              <h3 className="text-xl font-serif font-bold text-[#1a1a1a] mb-3">{feature.title}</h3>
              <p className="text-[#1a1a1a]/60 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Monuments */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-[#1a1a1a]">Iconic Landmarks</h2>
              <p className="mt-2 text-[#1a1a1a]/60">Must-visit historical treasures of India</p>
            </div>
            <Link to="/monuments" className="text-[#5A5A40] font-medium hover:underline">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Taj Mahal', loc: 'Agra', img: 'https://picsum.photos/seed/taj/800/600' },
              { name: 'Hampi', loc: 'Karnataka', img: 'https://picsum.photos/seed/hampi/800/600' },
              { name: 'Konark Sun Temple', loc: 'Odisha', img: 'https://picsum.photos/seed/konark/800/600' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl mb-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium">
                    {item.loc}
                  </div>
                </div>
                <h4 className="text-xl font-serif font-bold text-[#1a1a1a]">{item.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
