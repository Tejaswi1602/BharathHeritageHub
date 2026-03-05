import { motion } from 'motion/react';
import { Utensils, Sparkles, Landmark, Music, Camera } from 'lucide-react';

const culturalData = [
  {
    title: "Taj Mahal – Agra Culture",
    icon: "🕌",
    culture: [
      "Mughal heritage with Persian + Indian influence",
      "Marble inlay art (Pietra dura) and handicrafts",
      "Traditional leather goods and miniature paintings"
    ],
    food: [
      "Agra Petha (sweet)",
      "Mughlai biryani",
      "Bedai & Jalebi street food"
    ],
    experience: [
      "Sunrise Taj view",
      "Mehtab Bagh sunset photography"
    ],
    image: "https://media.architecturaldigest.com/photos/67acb9b0339bcbaaadeb91b5/16:9/w_2560%2Cc_limit/GettyImages-873536102.jpg"
  },
  {
    title: "Hampi – Hampi Culture",
    icon: "🏛",
    culture: [
      "Vijayanagara temple traditions",
      "Carnatic music & temple festivals",
      "Hippie café culture mixed with village lifestyle"
    ],
    food: [
      "South Indian meals on banana leaf",
      "Ragi mudde",
      "Filter coffee & café breakfasts"
    ],
    experience: [
      "Coracle boat ride",
      "Cycling through ruins",
      "Sunset at Matanga Hill"
    ],
    image: "https://assets-news.housing.com/news/wp-content/uploads/2022/08/31020547/places-to-visit-in-hampi-FEATURE-compressed.jpg"
  },
  {
    title: "Qutub Minar – Delhi Culture",
    icon: "🕌",
    culture: [
      "Blend of Mughal, Islamic & modern Indian culture",
      "Street markets and heritage walks",
      "Urdu poetry & historical storytelling"
    ],
    food: [
      "Chole bhature",
      "Parathas from Chandni Chowk",
      "Kebabs & street chaats"
    ],
    experience: [
      "Delhi street food walk",
      "Heritage photography"
    ],
    image: "https://staticprintenglish.theprint.in/wp-content/uploads/2023/08/Feature-Image-12-696x392.jpg"
  },
  {
    title: "Ajanta Caves – Ajanta Region Culture",
    icon: "🎨",
    culture: [
      "Strong Buddhist spiritual influence",
      "Ancient mural painting traditions",
      "Tribal and Maharashtrian folk lifestyle"
    ],
    food: [
      "Maharashtrian thali",
      "Vada pav",
      "Puran poli (sweet)"
    ],
    experience: [
      "Cave art exploration",
      "Guided storytelling tours"
    ],
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/ajanta-caves-chhatrapati-sambhaji-nagar-maharashtra-attr-hero-1?qlt=82&ts=1727010611256"
  },
  {
    title: "Konark Sun Temple – Odisha Culture",
    icon: "☀",
    culture: [
      "Odissi classical dance heritage",
      "Sand art and stone carving traditions",
      "Temple festivals and Rath Yatra influence"
    ],
    food: [
      "Dalma",
      "Chhena poda",
      "Temple-style vegetarian meals"
    ],
    experience: [
      "Konark Dance Festival",
      "Chandrabhaga beach sunrise"
    ],
    image: "https://melangeoftales.com/wp-content/uploads/2020/02/IMG_1116-01-scaled.jpeg"
  },
  {
    title: "Red Fort – Old Delhi Culture",
    icon: "🏰",
    culture: [
      "Mughal royal lifestyle",
      "Traditional bazaars and craftsmanship",
      "Independence Day patriotic celebrations"
    ],
    food: [
      "Mughlai kebabs",
      "Nihari",
      "Jalebi & rabri"
    ],
    experience: [
      "Sound & light show",
      "Chandni Chowk shopping"
    ],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4DOnuuQjpvb2bK4rtQbD5LjfGzHQhzMTtFg&s"
  },
  {
    title: "Amer Fort – Jaipur Culture",
    icon: "👑",
    culture: [
      "Royal Rajput traditions",
      "Folk dance (Ghoomar & Kalbeliya)",
      "Block printing and jewelry art"
    ],
    food: [
      "Dal baati churma",
      "Ghewar sweet",
      "Laal maas (spicy curry)"
    ],
    experience: [
      "Elephant ride",
      "Traditional puppet shows",
      "Rajasthani cultural dinner"
    ],
    image: "https://www.travelwithcg.com/wp-content/uploads/2021/02/Ganesh-Pol-scaled.jpg"
  },
  {
    title: "Khajuraho Group of Monuments – Khajuraho Culture",
    icon: "💃",
    culture: [
      "Chandela dynasty temple traditions",
      "Classical dance heritage",
      "Sculpture and stone carving art"
    ],
    food: [
      "Bundelkhand thali",
      "Kachori & samosa",
      "Local sweets and snacks"
    ],
    experience: [
      "Khajuraho Dance Festival",
      "Temple light & sound show"
    ],
    image: "https://www.iasgyan.in//ig-uploads/images//image0409.jpg"
  }
];

export default function Culture() {
  return (
    <div className="bg-[#f5f2ed] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-[#5A5A40]/10 rounded-full mb-6"
          >
            <Music className="h-8 w-8 text-[#5A5A40]" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-serif font-bold text-[#1a1a1a] mb-6"
          >
            Cultural Heritage
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#1a1a1a]/60 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Immerse yourself in the vibrant traditions, flavors, and experiences that breathe life into Bharat's historic landmarks.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 gap-16">
          {culturalData.map((item, idx) => (
            <motion.section
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[40px] overflow-hidden border border-[#1a1a1a]/5 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image Section */}
                <div className="lg:w-2/5 relative h-80 lg:h-auto overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:hidden" />
                  <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg">
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:w-3/5 p-10 lg:p-16">
                  <h2 className="text-3xl font-serif font-bold text-[#1a1a1a] mb-10 border-b border-[#1a1a1a]/5 pb-6">
                    {item.title}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Culture */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-[#5A5A40] mb-2">
                        <Landmark className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-xs">Culture</h3>
                      </div>
                      <ul className="space-y-3">
                        {item.culture.map((c, i) => (
                          <li key={i} className="text-sm text-[#1a1a1a]/70 leading-relaxed flex items-start">
                            <span className="mr-2 text-[#5A5A40]">•</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Food */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-[#5A5A40] mb-2">
                        <Utensils className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-xs">Famous Food 🍽</h3>
                      </div>
                      <ul className="space-y-3">
                        {item.food.map((f, i) => (
                          <li key={i} className="text-sm text-[#1a1a1a]/70 leading-relaxed flex items-start">
                            <span className="mr-2 text-[#5A5A40]">•</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Experience */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-[#5A5A40] mb-2">
                        <Sparkles className="h-5 w-5" />
                        <h3 className="font-bold uppercase tracking-wider text-xs">Special Experience</h3>
                      </div>
                      <ul className="space-y-3">
                        {item.experience.map((e, i) => (
                          <li key={i} className="text-sm text-[#1a1a1a]/70 leading-relaxed flex items-start">
                            <span className="mr-2 text-[#5A5A40]">•</span>
                            {e}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
