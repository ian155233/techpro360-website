export interface Attraction {
  id: string;
  name: string;
  tagline: string;
  category: 'nature' | 'adventure' | 'heritage' | 'festival' | 'commerce';
  categoryLabel: string;
  color: string; // Tailwind color or hex
  badgeBg: string;
  mapCoords: { x: number; y: number }; // SVG coordinate on 1000x750 canvas
  barangay: string;
  elevation: string;
  distanceFromCenter: string;
  bestTime: string;
  admission: string;
  image: string;
  description: string;
  historicalNote: string;
  highlights: string[];
  howToGetThere: string;
  travelTip: string;
  kmMarker?: string;
}

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'tayabo-reserve',
    name: 'Tayabo Nature Reserve & Eco-Dam',
    tagline: 'Pristine freshwater sanctuary in the Caraballo foothills',
    category: 'nature',
    categoryLabel: 'Eco-Tourism & Nature',
    color: '#10B981',
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    mapCoords: { x: 730, y: 270 },
    barangay: 'Barangay Tayabo',
    elevation: '180m ASL',
    distanceFromCenter: '8.5 km NE of City Hall',
    bestTime: '6:00 AM – 10:00 AM or late afternoon',
    admission: '₱30 Environmental Fee',
    image: '/assets/attractions/tayabo_reserve.jpg',
    description: 'A serene freshwater sanctuary surrounded by verdant hills and mahogany forests. Features peaceful wooden eco-viewing decks, refreshing mountain breezes, boating, and scenic trails where visitors reconnect with nature.',
    historicalNote: 'Originally engineered as an irrigation reservoir dam, Tayabo has transformed into a premier ecological park and community bird sanctuary protecting the Caraballo watershed.',
    highlights: [
      'Scenic Wooden Eco-Decks',
      'Freshwater Reservoir Boating',
      'Forest Canopy Walking Trail',
      'Mountain Breeze Picnic Grounds',
      'Migratory Bird Sanctuary'
    ],
    howToGetThere: 'From Maharlika Highway in Poblacion, take the San Jose-Rizal Road northeast towards Brgy. Tayabo (approx. 15-20 min by tricycle or private vehicle).',
    travelTip: 'Bring binoculars for birdwatching in the early morning, and rent a bamboo raft during calm morning hours.',
    kmMarker: 'KM 164'
  },
  {
    id: 'diamond-park',
    name: 'Diamond Park & Hilltop Shrine',
    tagline: '100+ stone steps to panoramic Central Luzon vistas',
    category: 'adventure',
    categoryLabel: 'Lookout & Adventure',
    color: '#F59E0B',
    badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    mapCoords: { x: 670, y: 110 },
    barangay: 'Maharlika Highway, Northern Gateway',
    elevation: '290m ASL',
    distanceFromCenter: '14.2 km North of City Hall',
    bestTime: 'Sunrise (5:30 AM) or Sunset (5:00 PM)',
    admission: 'Free Entrance',
    image: '/assets/attractions/diamond_park.jpg',
    description: 'Nestled on the northern gateway between Nueva Ecija and Nueva Vizcaya, Diamond Park invites adventurers to climb hundreds of stone steps through lush pine-scented trees to reach panoramic hilltop lookouts over the Caraballo mountain ranges.',
    historicalNote: 'Established as a scenic roadside rest haven and national park, it serves as the historic northern mountain pass gateway connecting Central Luzon to the Cagayan Valley.',
    highlights: [
      '100+ Stone Steps Trek',
      'Caraballo Valley 360° Panorama',
      'Fragrant Pine Tree Groves',
      'Hilltop Picnic Pavilions',
      'Iconic Gateway Photo Stop'
    ],
    howToGetThere: 'Travel north directly along Maharlika Highway (AH26) past Brgy. Kita-Kita toward the Carranglan boundary. The entrance is situated directly beside the highway.',
    travelTip: 'Climb during golden hour before sunset for magnificent lighting over the Nueva Ecija plains. Wear comfortable walking shoes.',
    kmMarker: 'KM 172'
  },
  {
    id: 'mt-williams',
    name: 'Mt. Williams Eco-Trail & Summit',
    tagline: 'Adventurous ridgeline trekking and untouched highland peaks',
    category: 'adventure',
    categoryLabel: 'Adventure & Trekking',
    color: '#06B6D4',
    badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    mapCoords: { x: 840, y: 190 },
    barangay: 'Brgy. Sto. Niño / Tayabo Ridge',
    elevation: '380m ASL',
    distanceFromCenter: '12 km NE of City Hall',
    bestTime: 'Dry season (November to May)',
    admission: '₱50 Guide / Eco-Registration',
    image: '/assets/attractions/mt_williams.jpg',
    description: 'Rising sharply above the northeastern plains, Mt. Williams is a favored trekking haven featuring rolling grassland ridges, breezy summits, and unobstructed views of the Caraballo mountain ranges.',
    historicalNote: 'Named during the early 20th century American surveyor period, this peak long guided travelers through the eastern Caraballo corridors and is now an eco-adventure park.',
    highlights: [
      'Scenic Ridge Day Trek',
      'Campground & Sunset Lookouts',
      'Fresh Mountain Spring Air',
      'Wildflower & Grassland Scenery',
      'Stargazing Night Camping'
    ],
    howToGetThere: 'Accessible via Brgy. Sto. Niño 2nd or Tayabo jump-off. Local barangay guides are available at the eco-tourism outpost.',
    travelTip: 'Start your trek before 7:00 AM to avoid the midday sun on the open grassland slopes. Bring at least 2 liters of water.',
    kmMarker: 'Trailhead KM 166'
  },
  {
    id: 'st-joseph-cathedral',
    name: 'St. Joseph the Worker Cathedral',
    tagline: 'Venerable spiritual home and Diocesan mother church',
    category: 'heritage',
    categoryLabel: 'Faith & Heritage',
    color: '#8B5CF6',
    badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    mapCoords: { x: 470, y: 510 },
    barangay: 'Brgy. Rafael Rueda Sr. (Poblacion)',
    elevation: '110m ASL',
    distanceFromCenter: 'In City Center Plaza',
    bestTime: '8:00 AM – 11:30 AM or 4:00 PM Mass',
    admission: 'Free (Donations Welcome)',
    image: '/assets/attractions/st_joseph_cathedral.webp',
    description: 'The spiritual epicenter and mother church of the Diocese of San Jose. Built in honor of Saint Joseph the Worker, this historic cathedral features elegant brickwork, soaring arches, and a vibrant community plaza.',
    historicalNote: 'Erected on historic grounds that have fostered the spiritual life of San Jose since its founding as a parish in 1910 and later designated the Cathedral Seat of the Diocese in 1984.',
    highlights: [
      'Diocesan Seat Architecture',
      'Patron Saint Joseph Shrine',
      'Historical Religious Artifacts',
      'Spiritual Reflection Garden',
      'Adjoining Historic Plaza'
    ],
    howToGetThere: 'Located in the heart of Poblacion along Bonifacio Street, facing the City Public Plaza. Easily reached on foot or by tricycle from anywhere in the city.',
    travelTip: 'Visit in the late afternoon to experience the serene golden light illuminating the stained glass windows and church facade.',
    kmMarker: 'KM 155'
  },
  {
    id: 'city-hall-plaza',
    name: 'San Jose City Hall & Cultural Civic Plaza',
    tagline: 'The dynamic civic and illuminated evening heart of the city',
    category: 'heritage',
    categoryLabel: 'Civic & Culture',
    color: '#3B82F6',
    badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    mapCoords: { x: 490, y: 460 },
    barangay: 'Brgy. Bonifacio / Ferdinand E. Marcos',
    elevation: '112m ASL',
    distanceFromCenter: 'City Center (KM 155)',
    bestTime: '5:30 PM – 9:00 PM (Evening Lights)',
    admission: 'Free Public Access',
    image: '/assets/attractions/city_hall_plaza.jpg',
    description: 'The administrative and civic showcase of San Jose City. Features modern city hall architecture, landscaped promenades, a dancing fountain with evening light shows, and a bustling night bazaar with local street fare.',
    historicalNote: 'The civic complex stands on historical government grounds representing San Jose’s rapid evolution from a pioneering frontier settlement into a chartered city.',
    highlights: [
      'Illuminated Dancing Fountain',
      'Spacious Public Promenade',
      'Night Food Stalls & Delicacies',
      'Historical Monuments & Murals',
      'Civic Event Amphitheater'
    ],
    howToGetThere: 'Situated immediately along Maharlika Highway at the city core, right across from the City Public Plaza.',
    travelTip: 'Bring family and friends in the evening around 6:30 PM to enjoy the colorful fountain lights and try grilled local street delicacies.',
    kmMarker: 'KM 155.5'
  },
  {
    id: 'palay-monument',
    name: 'Palay Monument (Golden Harvest Landmark)',
    tagline: 'Monument to golden grains and rice-farming heritage',
    category: 'heritage',
    categoryLabel: 'Agri-Heritage Landmark',
    color: '#EAB308',
    badgeBg: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    mapCoords: { x: 430, y: 580 },
    barangay: 'Brgy. Abar 1st / Maharlika Highway',
    elevation: '108m ASL',
    distanceFromCenter: '1.8 km South of City Hall',
    bestTime: 'Daylight hours for clear photos',
    admission: 'Free Public Landmark',
    image: '/assets/attractions/palay_monument.jpg',
    description: 'Standing proudly along the Maharlika Highway corridor, this landmark statue honors San Jose City’s vital contribution to Nueva Ecija as the premier Rice Granary of the Philippines. Depicts golden ears of palay held aloft.',
    historicalNote: 'Commissioned to celebrate the pioneering farmers who turned the wilderness of Central Luzon into fertile emerald and gold rice paddies.',
    highlights: [
      'Sculpted Golden Rice Sheaf',
      'Tribute to Filipino Farmers',
      'Iconic Southern Landmark',
      'Agricultural Heritage Marker'
    ],
    howToGetThere: 'Located on the highway island along Maharlika Highway in Brgy. Abar 1st, easily spotted when driving north toward Poblacion.',
    travelTip: 'Great photo stop on your way into the city center. Safe pedestrian sidewalks provide easy vantage points.',
    kmMarker: 'KM 152'
  },
  {
    id: 'tanduyong-festival',
    name: 'Tanduyong Cultural Festival Boulevard',
    tagline: 'The Philippines’ premier onion harvest and street dance fiesta',
    category: 'festival',
    categoryLabel: 'Cultural Festival',
    color: '#EC4899',
    badgeBg: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    mapCoords: { x: 510, y: 540 },
    barangay: 'Maharlika Highway & City Plaza Circuit',
    elevation: '110m ASL',
    distanceFromCenter: 'Central Street Circuit',
    bestTime: 'Annual 4th Week of April',
    admission: 'Free Street Festival',
    image: '/assets/attractions/tanduyong_festival.jpg',
    description: 'San Jose City is acclaimed as the "Onion Capital of the Philippines". Every April, the entire city bursts into radiant colors, rhythmic drumbeats, and synchronized street dancing where performers wear onion and rice-themed costumes honoring Saint Joseph for bountiful harvests.',
    historicalNote: 'Named after the "Tanduyong" — a native variety of shallot/red onion that flourished in the fertile soils of San Jose City and fueled its economic boom.',
    highlights: [
      'Grand Street Dancing Competition',
      'Giant Onion & Harvest Floats',
      'Vibrant Traditional Costumes',
      'Agri-Trade Fair & Farmers Market',
      'Night Concerts & Fireworks'
    ],
    howToGetThere: 'The festival spans the entire Maharlika Highway corridor through Poblacion, with the main stage setup at the City Plaza and Public Gymnasium.',
    travelTip: 'If visiting in April, book accommodations well in advance and bring cameras to capture the breathtaking street dance choreography!',
    kmMarker: 'City Parade Route'
  },
  {
    id: 'pagibang-damara',
    name: 'Pagibang Damara Harvest Celebration Grounds',
    tagline: 'Honoring ancestral harvest shelters and agricultural thanksgiving',
    category: 'festival',
    categoryLabel: 'Heritage Festival',
    color: '#F97316',
    badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    mapCoords: { x: 390, y: 480 },
    barangay: 'Brgy. Sto. Niño 1st / City Grounds',
    elevation: '109m ASL',
    distanceFromCenter: '2.5 km NW of City Hall',
    bestTime: 'Annual 2nd Week of December',
    admission: 'Free Public Event',
    image: '/assets/attractions/pagibang_damara.jpg',
    description: 'Commemorates the historic "Damara" (makeshift bamboo and nipa huts built by farmers during harvest season). When the palay was safely harvested, the damara would be dismantled amidst joyous feasting, music, and community thanksgiving.',
    historicalNote: 'The festival preserves the centuries-old bayanihan spirit of San Jose farmers who helped one another through cooperative harvesting before modern mechanization.',
    highlights: [
      'Traditional Damara Hut Displays',
      'Ancestral Harvest Rituals',
      'Native Food & Cooking Contests',
      'Palaro ng Lahi (Traditional Folk Games)',
      'Community Bayanihan Festivities'
    ],
    howToGetThere: 'Held at the city cultural grounds and designated open fields in Brgy. Sto. Niño 1st, easily accessible via tricycle.',
    travelTip: 'Experience authentic rural Filipino traditions, and sample kakanin (rice cakes) freshly cooked during the harvest demonstrations.',
    kmMarker: 'Heritage Route'
  },
  {
    id: 'agri-trading-post',
    name: 'San Jose Agri-Trading Post & Pasalubong Hub',
    tagline: 'The bustling commercial exchange of the Onion Heartland',
    category: 'commerce',
    categoryLabel: 'Agri-Commerce & Pasalubong',
    color: '#14B8A6',
    badgeBg: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    mapCoords: { x: 360, y: 680 },
    barangay: 'Brgy. Abar 2nd / Southern Maharlika',
    elevation: '105m ASL',
    distanceFromCenter: '3.6 km South of City Hall',
    bestTime: '7:00 AM – 5:00 PM daily',
    admission: 'Free Entry (Shopping Market)',
    image: '/assets/attractions/san_jose_seal.png',
    description: 'The major wholesale and retail terminal where millions of kilograms of red and yellow bulb onions, garlic, and fresh vegetables are packed and shipped across the archipelago. Visitors can purchase wholesale farm produce and sweet carabao pastillas.',
    historicalNote: 'San Jose City produces the largest volume of bulb onions in Central Luzon, and this trading post is the backbone of the regional agricultural economy.',
    highlights: [
      'Bulk Red & Yellow Onion Markets',
      'Artisanal Carabao Milk Pastillas',
      'Crispy Garlic & Tilapia Chips',
      'Locally Harvested Wild Honey',
      'Direct-From-Farmer Prices'
    ],
    howToGetThere: 'Located directly along the southbound lane of Maharlika Highway in Brgy. Abar 2nd, offering ample parking for cars and tourist buses.',
    travelTip: 'Do your pasalubong shopping here before heading home! Mesh sacks of Grade-A red onions make the ultimate souvenir from the Onion Capital.',
    kmMarker: 'KM 150'
  }
];

export const JEEPNEY_TOUR_STOPS = [
  {
    id: 'welcome-arch',
    km: 'KM 148',
    name: 'Southern Welcome Arch',
    title: 'Gateway to the Onion Heartland',
    coords: { x: 320, y: 730 },
    desc: 'The stately welcome monument marking entrance into San Jose City from Muñoz and Cabanatuan.',
    attractionId: 'agri-trading-post'
  },
  {
    id: 'palay-monument-stop',
    km: 'KM 152',
    name: 'Palay Monument',
    title: 'Tribute to Central Luzon Farmers',
    coords: { x: 430, y: 580 },
    desc: 'The golden sheaf sculpture celebrating the rice granary of the Philippines.',
    attractionId: 'palay-monument'
  },
  {
    id: 'cathedral-plaza-stop',
    km: 'KM 155',
    name: 'Cathedral & City Plaza',
    title: 'Historic Heart & Tanduyong Arena',
    coords: { x: 470, y: 510 },
    desc: 'St. Joseph the Worker Cathedral, illuminated dancing fountain, and Tanduyong festival grounds.',
    attractionId: 'st-joseph-cathedral'
  },
  {
    id: 'tayabo-stop',
    km: 'KM 164',
    name: 'Tayabo Nature Reserve',
    title: 'Freshwater Mountain Sanctuary',
    coords: { x: 730, y: 270 },
    desc: 'Tranquil eco-decks and reservoir boating nestled at the base of the Caraballo mountain range.',
    attractionId: 'tayabo-reserve'
  },
  {
    id: 'diamond-park-stop',
    km: 'KM 172',
    name: 'Diamond Park Hilltop',
    title: 'Caraballo Mountain Overlook',
    coords: { x: 670, y: 110 },
    desc: '100+ stone steps leading to breathtaking 360-degree vistas across Central Luzon and northern gateway.',
    attractionId: 'diamond-park'
  }
];
