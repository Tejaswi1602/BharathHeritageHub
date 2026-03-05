import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Camera, Landmark } from 'lucide-react';

interface Monument {
  id: number;
  name: string;
  location: string;
  image_url: string;
}

const monumentGalleries: Record<string, { images: string[], mapUrl?: string }> = {
  "Taj Mahal": {
    images: [
      "https://images.unsplash.com/photo-1564507592333-c60657ece523?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=800&q=80"
    ],
    mapUrl: "https://maps.app.goo.gl/FS8XGkS89VoPmrsK6"
  },
  "Hampi": {
    images: [
      "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=800&q=80", // Virupaksha Temple Main Gopuram
      "https://i0.wp.com/dharmikvibes.com/wp-content/uploads/2025/07/hampi.webp?fit=900%2C600&ssl=1", // Stone Chariot
      "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=800&q=80", // Temple Complex
       ],
    mapUrl: "https://maps.app.goo.gl/UFZYMr3aEY716G418"
  },
  "Qutub Minar": {
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqGPCSnt83eIta2P_ojs_Oc7YCd8dsBa1yAQgd1GWFhesK0VWon5qkr338MYgYSuz24gCydiUnccXNB-CdYQkYcgPA34kgBsB4TvY72SAN86PWUmuvZECDtFlVBz-8f3rsqo6Xu=s1360-w1360-h1020-rw",
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerZ7MRlQE5O7he-Mox9jxSAKLwxJBjmNxjoE0jjMf0m2uziI3h0brwuIIA9-rAi0w-AlKWfcmnLNJmWG5utrkm1BxgPa-3qrr7CykkntP6ow6n9_vXwSnbXUzcMmXn2Iil6WH3k=s1360-w1360-h1020-rw",
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqnFGl5PQn7BgE0_p_1KKNj03k-SBatnXiH-Tvu8l7Qf83qq8n34DvUoSrZZt23G99AzQdF3XDACJsdJx7Z2aMFuYLdmMBY1MoCSJCT_Hv69WH4qfnDhyzbVadvLrUqFl_oSUmG=s1360-w1360-h1020-rw",
      "https://lh3.googleusercontent.com/gps-cs-s/AHVAwereoo3Jrk9iyXRCKdkZr_qL1kAt1gw0TfW_1XPh3ySBb14NmKCBuV3_1XrA5K6wpxfbtA9aFsig4-TiNqM2ucc1Rc5fP1GBJjE3SdSB-nvXrG38cX0CvCy3JvK49w9Iw1g5pZAIbQ=s1360-w1360-h1020-rw"
    ],
    mapUrl: "https://maps.app.goo.gl/HgXgBQLbjR5xoTb96"
  },
  "Ajanta Caves": {
    images: [
      "https://jonistravelling.com/wp-content/uploads/2018/12/ajanta-caves-trip-aurangabad-india.jpg", // Cave Entrance
      "https://s7ap1.scene7.com/is/image/incredibleindia/ajanta-caves-chhatrapati-sambhaji-nagar-maharashtra-attr-hero-2?qlt=82&ts=1727010576169", // Cave Panorama
      "https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/tzy55knjxvk4f7tb7fyk.jpg", // Buddha Statue
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2iMJNUQ81C5P1H8hrDGGivOGJL8FJRvd4yjqPnfY2di7pxVdbwPyzjKxhCh4cQ09-2uSih8hhY2qn6fiLj-jyZbXQYZ7VZe_OHO0PmAI3z6syPHCD0hvYAOvBnAgJgfxZ4srQmpmXfb53/s1600/ajanta-caves-1.jpg"  // Cave Pillars
    ],
    mapUrl: "https://maps.app.goo.gl/hXhhWMF1rA5tAUCy5"
  },
  "Konark Sun Temple": {
    images: [
      "https://www.transformingtravels.com/wp-content/uploads/2025/09/Best-time-to-visit-Konark-Sun-temple-1920x960.png", // Main Temple
      "https://www.dailyartmagazine.com/wp-content/uploads/2024/06/Cover-Photo-768x464.jpg", // Sun Wheel
      "https://upload.wikimedia.org/wikipedia/commons/3/34/Sun_Temple_Konark_Puri_District_Odisha.jpg", // Sculptures
      "https://www.worldhistory.org/uploads/images/11649.jpg"  // Temple Base
    ],
    mapUrl: "https://maps.app.goo.gl/C6cnBmsyDTburGGB7"
  },
  "Red Fort": {
    images: [
      "https://cdn.britannica.com/20/189820-050-D650A54D/Red-Fort-Old-Delhi-India.jpg", // Lahori Gate
      "https://assets.cntraveller.in/photos/60ba24a9e1b212c19a818042/4:3/w_4416,h_3312,c_limit/EDJ02K.jpg", // Diwan-i-Aam
      "https://media.istockphoto.com/id/481216092/photo/diwan-i-am-at-the-red-fort-in-delhi-india.jpg?s=612x612&w=0&k=20&c=h7Hj_hVNa8NO17rkfGtQTMavqGpxOck10d_lo4BCFDM=", // Night View
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbvC4xiPjVOi3-66k9bHDhtB-8oVM48-TJRhQ4MPO-f-tK3M6jE4EQH15tfVuyaVoFZCelZ8_V-OhG3n5-CqfpMqyXW3xh1JukYdVG2BdfY3L-MZaxdnFV80D93WnF9p3IOF8Zd1_gbenm-KgEln9kxuzhUPiQrX7HwcvDVPQDcVCXucQ_oABLhLVSrTM/w640-h360-rw/2024-07-10.jpg"  // Red Sandstone Walls
    ],
    mapUrl: "https://www.google.com/maps/search/Visit%20the%20Red%20Fort,%20Rohini,%20Delhi"
  },
  "Amer Fort": {
    images: [
      "https://www.travelwithcg.com/wp-content/uploads/2021/02/Ganesh-Pol-scaled.jpg", // Fort Exterior
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80", // Sheesh Mahal
      "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?auto=format&fit=crop&w=800&q=80", // Ganesh Pol
      "https://live.staticflickr.com/4403/36214683154_99b3f9abe0_b.jpg"  // Maota Lake View
    ],
    mapUrl: "https://maps.app.goo.gl/bk2qSWV5QoK3f9nU8"
  },
  "Khajuraho Group of Monuments": {
    images: [
      "https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2025/06/25125602/khajuraho-fi.jpeg?tr=w-1200,q-60", // Kandariya Mahadeva
      "https://media.assettype.com/outlooktraveller%2F2024-09-28%2Ff6onhspi%2Fshutterstock2152949513.jpg?w=480&auto=format%2Ccompress", // Temple Spires
      "https://cdn.yehaindia.com/wp-content/uploads/2019/07/Khajuraho.png", // Detailed Carvings
      "https://www.shutterstock.com/image-photo/lion-sculpture-temple-khajuraho-complex-260nw-2669766795.jpg"  // Temple Complex
    ],
    mapUrl: "https://maps.app.goo.gl/BZjJsSuh5yWDvHWbA"
  }
};

export default function Tours() {
  const [monuments, setMonuments] = useState<Monument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/monuments')
      .then(res => res.json())
      .then(data => {
        setMonuments(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f2ed]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5A5A40]"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f2ed] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-[#5A5A40]/10 rounded-full mb-6"
          >
            <Landmark className="h-8 w-8 text-[#5A5A40]" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-serif font-bold text-[#1a1a1a] mb-4"
          >
            Virtual Landmark Tours
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#1a1a1a]/60 max-w-2xl mx-auto"
          >
            Step into the history of Bharat. Explore these iconic landmarks through high-definition visual perspectives.
          </motion.p>
        </header>

        <div className="space-y-24">
          {monuments.map((monument, mIdx) => {
            const galleryData = monumentGalleries[monument.name] || { images: [monument.image_url] };
            const gallery = galleryData.images;
            
            return (
              <motion.section 
                key={monument.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1a1a1a]/10 pb-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-[#5A5A40]/5 rounded-xl mt-1">
                      <Landmark className="h-6 w-6 text-[#5A5A40]" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-[#1a1a1a] mb-2">{monument.name}</h2>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center text-[#5A5A40] text-sm">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{monument.location}</span>
                        </div>
                        {galleryData.mapUrl && (
                          <a 
                            href={galleryData.mapUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-[#5A5A40] hover:underline flex items-center"
                          >
                            View on Google Maps
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-[#1a1a1a]/40 text-sm font-bold uppercase tracking-widest">
                    <Camera className="h-4 w-4" />
                    <span>{gallery.length} Landmark Views</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {gallery.map((img, iIdx) => (
                    <motion.div
                      key={iIdx}
                      whileHover={{ scale: 1.02 }}
                      className={`relative overflow-hidden rounded-2xl shadow-sm aspect-[4/3] ${
                        iIdx === 0 ? 'md:col-span-2 md:row-span-2 aspect-auto h-full' : ''
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${monument.name} view ${iIdx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white text-[10px] font-bold uppercase tracking-wider bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
                          Landmark View {iIdx + 1}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
