import type { CircuitData } from "@/types/yatra";

export const SEED_CIRCUITS: CircuitData[] = [
  {
    slug: "12-jyotirlinga",
    name: "12 Jyotirlinga",
    subtitle: "The Twelve Sacred Pillars of Infinite Light",
    significance:
      "Spanning from Somnath on Gujarat's coast to Rameswaram at India's southern tip and Kedarnath in the snow-clad Himalayas, the Dwadasa Jyotirlingas represent Lord Shiva's boundless luminous presence.",
    bestTime: "October – March (and May – June / Sept – Oct for Kedarnath)",
    howWeCover:
      "Covered either via our regional Maharashtra 5 Jyotirlinga batch (6D/5N), Gujarat-MP circuits, or our signature 18-day grand Complete 12 Jyotirlinga Yatra ex-Pune.",
    coverImage: "/images/yatras/somnath.webp",
    templeCountLabel: "12 Sacred Shrines",
    temples: [
      { slug: "somnath", name: "Shri Somnath Jyotirlinga", deity: "Lord Shiva", city: "Prabhas Patan", state: "Gujarat", significance: "First of the 12 Jyotirlingas beside the Arabian Sea.", image: "/images/yatras/somnath.webp" },
      { slug: "mallikarjuna", name: "Shri Mallikarjuna", deity: "Lord Shiva & Parvati", city: "Srisailam", state: "Andhra Pradesh", significance: "Rare combined Jyotirlinga and Shakti Peeth atop Nallamala Hills.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "mahakaleshwar", name: "Shri Mahakaleshwar", deity: "Lord Shiva", city: "Ujjain", state: "Madhya Pradesh", significance: "Only south-facing (Dakshinamurti) Jyotirlinga famed for Bhasma Aarti.", image: "/images/yatras/varanasi.webp" },
      { slug: "omkareshwar", name: "Shri Omkareshwar", deity: "Lord Shiva", city: "Khandwa", state: "Madhya Pradesh", significance: "Set on an Om-shaped sacred island in the Narmada River.", image: "/images/yatras/ganga-aarti.webp" },
      { slug: "kedarnath", name: "Shri Kedarnath", deity: "Lord Shiva", city: "Rudraprayag", state: "Uttarakhand", significance: "Highest Jyotirlinga at 3,583m amid snow-capped Himalayan peaks.", image: "/images/yatras/kedarnath.webp" },
      { slug: "bhimashankar", name: "Shri Bhimashankar", deity: "Lord Shiva", city: "Pune District", state: "Maharashtra", significance: "Forested Sahyadri Jyotirlinga and source of the Bhima River.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "kashi-vishwanath", name: "Shri Kashi Vishwanath", deity: "Lord Shiva", city: "Varanasi", state: "Uttar Pradesh", significance: "Heart of eternal Kashi on the western bank of Mother Ganga.", image: "/images/yatras/varanasi.webp" },
      { slug: "trimbakeshwar", name: "Shri Trimbakeshwar", deity: "Lord Shiva", city: "Nashik", state: "Maharashtra", significance: "Origin of the sacred Godavari river with three-faced lingam.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "vaidyanath", name: "Shri Baidyanath Dham", deity: "Lord Shiva", city: "Deoghar", state: "Jharkhand", significance: "Revered healing Jyotirlinga visited by crores during Shravan.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "nageshwar", name: "Shri Nageshwar", deity: "Lord Shiva", city: "Dwarka", state: "Gujarat", significance: "Ancient coastal Jyotirlinga symbolising protection from negativity.", image: "/images/yatras/somnath.webp" },
      { slug: "rameswaram", name: "Shri Ramanathaswamy", deity: "Lord Shiva", city: "Rameswaram", state: "Tamil Nadu", significance: "Consecrated by Shri Rama; famed for 1,212 carved corridor pillars.", image: "/images/yatras/rameswaram.webp" },
      { slug: "grishneshwar", name: "Shri Grishneshwar", deity: "Lord Shiva", city: "Ellora / Verul", state: "Maharashtra", significance: "Twelfth Jyotirlinga crafted in red stone beside Ellora Caves.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "aundha-nagnath", name: "Shri Aundha Nagnath", deity: "Lord Shiva", city: "Hingoli", state: "Maharashtra", significance: "Historic Hemadpanthi shrine revered in Maharashtra tradition.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "parli-vaijnath", name: "Shri Parli Vaijnath", deity: "Lord Shiva", city: "Beed", state: "Maharashtra", significance: "Part of the traditional Maharashtra 5 Jyotirlinga parikrama.", image: "/images/yatras/ashtavinayak.webp" },
    ],
  },
  {
    slug: "char-dham",
    name: "Char Dham",
    subtitle: "Yamunotri · Gangotri · Kedarnath · Badrinath",
    significance:
      "The supreme Himalayan pilgrimage along the sacred Garhwal river valleys—cleansing karmas and awakening inner stillness amid alpine peaks.",
    bestTime: "May – June and September – October",
    howWeCover:
      "Available as a senior-paced 12D/11N ex-Haridwar/Pune road yatra or a comfortable 6D/5N helicopter charter.",
    coverImage: "/images/yatras/kedarnath.webp",
    templeCountLabel: "4 Himalayan Dhams",
    temples: [
      { slug: "yamunotri", name: "Yamunotri Dham", deity: "Goddess Yamuna", city: "Uttarkashi", state: "Uttarakhand", significance: "Westernmost shrine and origin of the sacred Yamuna river.", image: "/images/yatras/kedarnath.webp" },
      { slug: "gangotri", name: "Gangotri Dham", deity: "Goddess Ganga", city: "Uttarkashi", state: "Uttarakhand", significance: "White stone temple marking Mother Ganga's descent to earth.", image: "/images/yatras/badrinath.webp" },
      { slug: "kedarnath-dham", name: "Kedarnath Dham", deity: "Lord Shiva", city: "Rudraprayag", state: "Uttarakhand", significance: "Ancient stone shrine at the head of the Mandakini valley.", image: "/images/yatras/kedarnath.webp" },
      { slug: "badrinath-dham", name: "Badrinath Dham", deity: "Lord Badri Vishal", city: "Chamoli", state: "Uttarakhand", significance: "One of the eternal Char Dhams along the Alaknanda river.", image: "/images/yatras/badrinath.webp" },
      { slug: "har-ki-pauri", name: "Har Ki Pauri", deity: "Ganga Maa", city: "Haridwar", state: "Uttarakhand", significance: "Gateway of Char Dham famed for twilight Ganga Aarti.", image: "/images/yatras/ganga-aarti.webp" },
      { slug: "triveni-ghat", name: "Triveni Ghat & Laxman Jhula", deity: "Sacred Ganga", city: "Rishikesh", state: "Uttarakhand", significance: "Peaceful Himalayan yoga and evening aarti sanctuary.", image: "/images/yatras/varanasi.webp" },
    ],
  },
  {
    slug: "ashtavinayak",
    name: "Ashtavinayak",
    subtitle: "Eight Swayambhu Ganesh Temples Around Pune",
    significance:
      "The beloved Maharashtra parikrama of eight self-manifested Ganapati idols—each celebrating a distinct form of wisdom, auspicious beginnings, and family harmony.",
    bestTime: "Year-round (Peak: Bhadrapada, Maghi & Winter)",
    howWeCover:
      "Our flagship 2D/1N ex-Pune AC coach departure follows the traditional shastric order starting and concluding at Morgaon.",
    coverImage: "/images/yatras/ashtavinayak.webp",
    templeCountLabel: "8 Swayambhu Shrines",
    temples: [
      { slug: "morgaon", name: "Mayureshwar (Morgaon)", deity: "Lord Ganesha", city: "Baramati", state: "Maharashtra", significance: "First and concluding shrine of the Ashtavinayak yatra.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "siddhatek", name: "Siddhivinayak (Siddhatek)", deity: "Lord Ganesha", city: "Ahilyanagar", state: "Maharashtra", significance: "Right-trunked Ganesha seated on the banks of Bhima river.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "pali", name: "Ballaleshwar (Pali)", deity: "Lord Ganesha", city: "Raigad", state: "Maharashtra", significance: "Only shrine named after a devotee—young Ballal.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "mahad", name: "Varadavinayak (Mahad)", deity: "Lord Ganesha", city: "Raigad", state: "Maharashtra", significance: "Blesser of boons featuring an eternal Nanda Deep since 1892.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "theur", name: "Chintamani (Theur)", deity: "Lord Ganesha", city: "Pune", state: "Maharashtra", significance: "Peace-giving shrine closest to Pune city.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "lenyadri", name: "Girijatmaj (Lenyadri)", deity: "Lord Ganesha", city: "Junnar", state: "Maharashtra", significance: "Rock-cut cave temple overlooking Junnar hills.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "ozar", name: "Vighnahar (Ozar)", deity: "Lord Ganesha", city: "Junnar", state: "Maharashtra", significance: "Remover of obstacles adorned with golden dome.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "ranjangaon", name: "Mahaganapati (Ranjangaon)", deity: "Lord Ganesha", city: "Shirur", state: "Maharashtra", significance: "Powerful form worshipped by Lord Shiva before Tripurasura victory.", image: "/images/yatras/ashtavinayak.webp" },
    ],
  },
  {
    slug: "sade-teen-shakti-peeth",
    name: "Sade Teen Shakti Peeth",
    subtitle: "Kolhapur · Tuljapur · Mahur · Saptashrungi",
    significance:
      "Maharashtra's three-and-a-half supreme Goddess temples celebrating Mahalaxmi, Tulja Bhavani, Renuka Devi, and Saptashrungi Nivasini.",
    bestTime: "October – March & Navratri",
    howWeCover:
      "5D/4N ex-Pune luxury coach journey with senior-friendly hill shuttle coordination at Saptashrungi and Mahur.",
    coverImage: "/images/yatras/pandharpur-wari.webp",
    templeCountLabel: "3.5 Shakti Peeths",
    temples: [
      { slug: "kolhapur-mahalaxmi", name: "Shri Ambabai (Mahalaxmi)", deity: "Goddess Mahalaxmi", city: "Kolhapur", state: "Maharashtra", significance: "Full Peeth famed for Kiranotsav sun-ray miracle.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "tuljapur", name: "Shri Tulja Bhavani", deity: "Goddess Bhavani", city: "Dharashiv", state: "Maharashtra", significance: "Kuldaivat of Chhatrapati Shivaji Maharaj and Maharashtra families.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "mahur", name: "Shri Renuka Devi", deity: "Goddess Renuka", city: "Mahur", state: "Maharashtra", significance: "Hilltop Shakti Peeth and mother of Lord Parashurama.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "saptashrungi", name: "Shri Saptashrungi Devi", deity: "Goddess Bhagavati", city: "Vani, Nashik", state: "Maharashtra", significance: "Half-Peeth nestled across seven sacred Sahyadri peaks.", image: "/images/yatras/kedarnath.webp" },
    ],
  },
  {
    slug: "shakti-peeth",
    name: "Shakti Peeth Highlights",
    subtitle: "Devi Darshan Across North, East & Himachal",
    significance:
      "Sacred seats of Adi Shakti from Vaishno Devi and Kangra Devi in the Himalayas to Kamakhya and Kalighat in the East.",
    bestTime: "March – April & September – November",
    howWeCover:
      "Curated regional trails including Himachal Shakti Peeths, Vaishno Devi + Amritsar, and Kamakhya–Kalighat.",
    coverImage: "/images/yatras/badrinath.webp",
    templeCountLabel: "10+ Devi Shrines",
    temples: [
      { slug: "vaishno-devi", name: "Mata Vaishno Devi", deity: "Adi Shakti", city: "Katra", state: "Jammu & Kashmir", significance: "Holy cave shrine in Trikuta mountains with helicopter/battery-car options.", image: "/images/yatras/kedarnath.webp" },
      { slug: "kamakhya", name: "Maa Kamakhya Temple", deity: "Goddess Kamakhya", city: "Guwahati", state: "Assam", significance: "One of the oldest Tantric Shakti Peeths overlooking Brahmaputra.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "kalighat", name: "Kalighat Kali Temple", deity: "Maa Kali", city: "Kolkata", state: "West Bengal", significance: "Revered 51 Shakti Peeth shrine on Adi Ganga.", image: "/images/yatras/varanasi.webp" },
      { slug: "jwala-ji", name: "Jwala Ji & Chintpurni", deity: "Goddess Jwalamukhi", city: "Kangra", state: "Himachal Pradesh", significance: "Eternal sacred blue flames emerging naturally from rock.", image: "/images/yatras/badrinath.webp" },
      { slug: "naina-devi", name: "Naina Devi & Chamunda", deity: "Goddess Durga", city: "Bilaspur", state: "Himachal Pradesh", significance: "Scenic hill temples part of Himachal Devi circuit.", image: "/images/yatras/badrinath.webp" },
    ],
  },
  {
    slug: "divya-desam",
    name: "Divya Desam & South Shrines",
    subtitle: "Tirupati · Srirangam · Guruvayur · Padmanabhaswamy",
    significance:
      "The 108 Vishnu temples sung by the Alvar saints—celebrated for soaring gopurams, daily Vedic chanting, and majestic sanctums.",
    bestTime: "October – March",
    howWeCover:
      "Available via Tirupati Express, Tamil Nadu Temple Trail, and Kerala Temples yatras with flight/train options ex-Pune.",
    coverImage: "/images/yatras/south-gopuram.webp",
    templeCountLabel: "8+ Divya Desams",
    temples: [
      { slug: "tirupati-balaji", name: "Tirumala Venkateswara", deity: "Lord Balaji", city: "Tirupati", state: "Andhra Pradesh", significance: "Most visited Vishnu kshetra atop seven sacred Tirumala hills.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "srirangam", name: "Sri Ranganathaswamy", deity: "Lord Vishnu", city: "Tiruchirappalli", state: "Tamil Nadu", significance: "First and grandest Divya Desam spanning 155 sacred acres.", image: "/images/yatras/rameswaram.webp" },
      { slug: "padmanabhaswamy", name: "Anantha Padmanabhaswamy", deity: "Lord Vishnu", city: "Thiruvananthapuram", state: "Kerala", significance: "Iconic reclining Vishnu sanctum in Dravidian-Kerala style.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "guruvayur", name: "Guruvayur Sri Krishna", deity: "Lord Guruvayurappan", city: "Thrissur", state: "Kerala", significance: "Bhuloka Vaikuntha famous for soothing elephant & lamp rituals.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "brihadeeswarar", name: "Brihadeeswarar & Thanjavur", deity: "Lord Shiva", city: "Thanjavur", state: "Tamil Nadu", significance: "Chola architectural marvel with granite vimana.", image: "/images/yatras/rameswaram.webp" },
      { slug: "meenakshi", name: "Meenakshi Amman Temple", deity: "Goddess Meenakshi", city: "Madurai", state: "Tamil Nadu", significance: "Radiant gopurams and evening Palliarai ceremony.", image: "/images/yatras/south-gopuram.webp" },
    ],
  },
  {
    slug: "pancha-bhoota",
    name: "Pancha Bhoota Sthalam",
    subtitle: "Five Elemental Shrines of Lord Shiva",
    significance:
      "Five ancient South Indian Shiva temples representing Earth (Kanchipuram), Water (Tiruvanaikaval), Fire (Tiruvannamalai), Air (Srikalahasti), and Space (Chidambaram).",
    bestTime: "November – February",
    howWeCover:
      "Covered in our Tamil Nadu Temple Trail and bespoke South India custom yatras.",
    coverImage: "/images/yatras/rameswaram.webp",
    templeCountLabel: "5 Elemental Shrines",
    temples: [
      { slug: "chidambaram", name: "Thillai Nataraja (Space)", deity: "Lord Nataraja", city: "Chidambaram", state: "Tamil Nadu", significance: "Represents Akasha (Ether) with Chidambara Rahasyam.", image: "/images/yatras/rameswaram.webp" },
      { slug: "arunachaleswarar", name: "Arunachaleswarar (Fire)", deity: "Lord Shiva", city: "Tiruvannamalai", state: "Tamil Nadu", significance: "Agni Lingam at the foot of holy Arunachala hill.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "ekambareswarar", name: "Ekambareswarar (Earth)", deity: "Lord Shiva", city: "Kanchipuram", state: "Tamil Nadu", significance: "Prithvi Lingam beside a 3,500-year-old mango tree.", image: "/images/yatras/rameswaram.webp" },
      { slug: "jambukeswarar", name: "Jambukeswarar (Water)", deity: "Lord Shiva", city: "Thiruvanaikaval", state: "Tamil Nadu", significance: "Appu Lingam nourished by an eternal underground spring.", image: "/images/yatras/rameswaram.webp" },
      { slug: "srikalahasti", name: "Srikalahasteeswara (Air)", deity: "Lord Shiva", city: "Srikalahasti", state: "Andhra Pradesh", significance: "Vayu Lingam whose sanctum lamp flickers gently without draft.", image: "/images/yatras/south-gopuram.webp" },
    ],
  },
  {
    slug: "pandharpur-sant",
    name: "Pandharpur & Sant Bhumi",
    subtitle: "Vitthal–Rukmini · Alandi · Dehu · Jejuri",
    significance:
      "Walk in the footsteps of Sant Dnyaneshwar Maharaj and Sant Tukaram Maharaj toward Pandharpur's Chandrabhaga river and Lord Vitthala.",
    bestTime: "Year-round (Ashadhi & Kartiki Ekadashi specials)",
    howWeCover:
      "1-day and 2-day ex-Pune departures ideal for senior citizens and Maharashtra devotee families.",
    coverImage: "/images/yatras/pandharpur-wari.webp",
    templeCountLabel: "5 Warkari Kshetras",
    temples: [
      { slug: "pandharpur-vitthal", name: "Shri Vitthal–Rukmini Mandir", deity: "Lord Panduranga", city: "Pandharpur", state: "Maharashtra", significance: "Spiritual capital of Maharashtra's Warkari bhakti tradition.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "alandi", name: "Sant Dnyaneshwar Samadhi", deity: "Sant Dnyaneshwar", city: "Alandi, Pune", state: "Maharashtra", significance: "Serene temple along Indrayani river 25 km from Pune.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "dehu", name: "Sant Tukaram Maharaj Mandir", deity: "Sant Tukaram", city: "Dehu, Pune", state: "Maharashtra", significance: "Birthplace and Gatha Mandir of Sant Tukaram.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "jejuri", name: "Khandoba Gad (Jejuri)", deity: "Lord Khandoba", city: "Jejuri, Pune", state: "Maharashtra", significance: "Golden bhandara hilltop temple revered across Maharashtra.", image: "/images/yatras/ashtavinayak.webp" },
    ],
  },
  {
    slug: "datta-circuit",
    name: "Datta Circuit",
    subtitle: "Akkalkot · Ganagapur · Narsobawadi",
    significance:
      "Devoted to Shri Dattatreya avatars—Swami Samarth Maharaj and Shri Narasimha Saraswati—offering deep solace and ancestral grace.",
    bestTime: "Year-round (Datta Jayanti & Guru Purnima specials)",
    howWeCover:
      "3D/2N Akkalkot–Ganagapur–Tuljapur and Kolhapur–Narsobawadi weekend batches from Pune.",
    coverImage: "/images/yatras/tour-manager.webp",
    templeCountLabel: "4 Datta Kshetras",
    temples: [
      { slug: "akkalkot", name: "Shri Swami Samarth Maharaj", deity: "Swami Samarth", city: "Akkalkot", state: "Maharashtra", significance: "Vatavriksha Mandir and peaceful Annachhatra seva.", image: "/images/yatras/ashtavinayak.webp" },
      { slug: "ganagapur", name: "Shri Dattatreya Sangam", deity: "Narasimha Saraswati", city: "Ganagapur", state: "Karnataka", significance: "Nirguna Paduka darshan at Bhima–Amarja confluence.", image: "/images/yatras/pandharpur-wari.webp" },
      { slug: "narsobawadi", name: "Narsobawadi Datta Mandir", deity: "Lord Dattatreya", city: "Shirol", state: "Maharashtra", significance: "Tranquil Krishna–Panchganga riverfront shrine.", image: "/images/yatras/tour-manager.webp" },
      { slug: "audumbar", name: "Audumbar Datta Kshetra", deity: "Lord Dattatreya", city: "Sangli", state: "Maharashtra", significance: "Sacred riverside shrine beside ancient Audumbar trees.", image: "/images/yatras/pandharpur-wari.webp" },
    ],
  },
  {
    slug: "braj-bhoomi",
    name: "Braj Bhoomi & Kashi-Ayodhya",
    subtitle: "Mathura · Vrindavan · Ayodhya · Kashi · Prayagraj",
    significance:
      "Experience Krishna bhakti across Yamuna banks in Vrindavan alongside the sacred triangle of Kashi Vishwanath, Ayodhya Ram Mandir, and Triveni Sangam.",
    bestTime: "October – March",
    howWeCover:
      "Separate 4D/3N Braj Bhoomi and 6D/5N Kashi–Ayodhya–Prayagraj batches with flight/train options ex-Pune.",
    coverImage: "/images/yatras/varanasi.webp",
    templeCountLabel: "9 Sacred Spots",
    temples: [
      { slug: "banke-bihari", name: "Shri Banke Bihari Mandir", deity: "Lord Krishna", city: "Vrindavan", state: "Uttar Pradesh", significance: "Heart of Vrindavan bhakti with enchanting jhanki darshan.", image: "/images/yatras/ganga-aarti.webp" },
      { slug: "krishna-janmabhoomi", name: "Shri Krishna Janmasthan", deity: "Lord Krishna", city: "Mathura", state: "Uttar Pradesh", significance: "Sacred birthplace of Bhagwan Shri Krishna.", image: "/images/yatras/varanasi.webp" },
      { slug: "prem-mandir", name: "Prem Mandir & Govardhan", deity: "Radha Krishna", city: "Vrindavan", state: "Uttar Pradesh", significance: "Carved white marble temple and sacred Govardhan hill.", image: "/images/yatras/badrinath.webp" },
      { slug: "ayodhya-ram-mandir", name: "Shri Ram Janmabhoomi Mandir", deity: "Ram Lalla", city: "Ayodhya", state: "Uttar Pradesh", significance: "Grand Nagara-style temple on the banks of Sarayu river.", image: "/images/yatras/varanasi.webp" },
      { slug: "prayagraj-sangam", name: "Triveni Sangam & Bade Hanuman", deity: "Ganga-Yamuna-Saraswati", city: "Prayagraj", state: "Uttar Pradesh", significance: "Holy confluence of three sacred rivers.", image: "/images/yatras/ganga-aarti.webp" },
    ],
  },
  {
    slug: "ramayana-trail",
    name: "Ramayana & Himalayan Trails",
    subtitle: "Sri Lanka · Nepal Pashupatinath · Kailash Mansarovar",
    significance:
      "Cross-border spiritual journeys tracing Shri Rama's trail in Sri Lanka, Lord Pashupatinath & Muktinath in Nepal, and sacred Kailash Mansarovar.",
    bestTime: "April – October (Kailash/Nepal) & Nov – April (Sri Lanka)",
    howWeCover:
      "Fully escorted international departures ex-Pune/Mumbai with visa, flights, satvik Indian meals, and medical safety.",
    coverImage: "/images/yatras/kailash.webp",
    templeCountLabel: "8 International Shrines",
    temples: [
      { slug: "pashupatinath", name: "Shri Pashupatinath Temple", deity: "Lord Shiva", city: "Kathmandu", state: "Nepal", significance: "UNESCO heritage Shiva temple on Bagmati river.", image: "/images/yatras/kedarnath.webp" },
      { slug: "muktinath", name: "Shri Muktinath Dham", deity: "Lord Vishnu", city: "Mustang", state: "Nepal", significance: "108 sacred Mukti Dhara spouts in high Mustang valley.", image: "/images/yatras/badrinath.webp" },
      { slug: "mansarovar", name: "Mount Kailash & Lake Mansarovar", deity: "Lord Shiva", city: "Ngari", state: "Tibet", significance: "Axis Mundi and supreme abode of Adi Yogi Shiva.", image: "/images/yatras/kailash.webp" },
      { slug: "seetha-amman", name: "Seetha Amman & Munneswaram", deity: "Mata Sita & Shiva", city: "Nuwara Eliya", state: "Sri Lanka", significance: "Ashok Vatika temple and historic Munneswaram Shiva shrine.", image: "/images/yatras/south-gopuram.webp" },
      { slug: "koneswaram", name: "Thirukoneswaram & Kataragama", deity: "Lord Shiva", city: "Trincomalee", state: "Sri Lanka", significance: "Cliffside ocean temple tied to Ramayana history.", image: "/images/yatras/somnath.webp" },
    ],
  },
];

export interface IndiaStateSpot {
  id: string;
  name: string;
  temples: string[];
  recommendedYatraSlug: string;
  recommendedYatraTitle: string;
  cx: number;
  cy: number;
}

export const INDIA_MAP_STATES: IndiaStateSpot[] = [
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    temples: ["Kedarnath", "Badrinath", "Yamunotri", "Gangotri", "Haridwar", "Rishikesh"],
    recommendedYatraSlug: "char-dham-yatra",
    recommendedYatraTitle: "Char Dham Yatra (12D/11N)",
    cx: 190,
    cy: 112,
  },
  {
    id: "jammu-himachal",
    name: "J&K & Himachal",
    temples: ["Vaishno Devi", "Amarnath", "Jwalamukhi", "Chintpurni"],
    recommendedYatraSlug: "vaishno-devi-amritsar",
    recommendedYatraTitle: "Vaishno Devi + Amritsar (6D/5N)",
    cx: 145,
    cy: 74,
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    temples: ["Kashi Vishwanath", "Ayodhya Ram Mandir", "Prayagraj Sangam", "Mathura–Vrindavan"],
    recommendedYatraSlug: "kashi-ayodhya-prayagraj",
    recommendedYatraTitle: "Kashi–Ayodhya–Prayagraj (6D/5N)",
    cx: 245,
    cy: 170,
  },
  {
    id: "gujarat",
    name: "Gujarat",
    temples: ["Somnath Jyotirlinga", "Dwarkadhish", "Nageshwar", "Bet Dwarka"],
    recommendedYatraSlug: "dwarka-somnath-nageshwar",
    recommendedYatraTitle: "Dwarka–Somnath–Nageshwar (6D/5N)",
    cx: 95,
    cy: 235,
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    temples: ["Ujjain Mahakaleshwar", "Omkareshwar Jyotirlinga"],
    recommendedYatraSlug: "ujjain-mahakal-omkareshwar",
    recommendedYatraTitle: "Ujjain Mahakal–Omkareshwar (3D/2N)",
    cx: 185,
    cy: 235,
  },
  {
    id: "maharashtra",
    name: "Maharashtra (Base: Pune)",
    temples: ["Ashtavinayak", "Pandharpur", "Shirdi", "5 Jyotirlingas", "Sade Teen Shakti Peeth"],
    recommendedYatraSlug: "ashtavinayak-darshan-ex-pune",
    recommendedYatraTitle: "Ashtavinayak Darshan ex-Pune (2D/1N)",
    cx: 148,
    cy: 300,
  },
  {
    id: "odisha-east",
    name: "Odisha, Bihar & Assam",
    temples: ["Jagannath Puri", "Konark", "Baidyanath Dham", "Gaya", "Kamakhya", "Kalighat"],
    recommendedYatraSlug: "jagannath-puri-konark-bhubaneswar",
    recommendedYatraTitle: "Jagannath Puri–Konark (5D/4N)",
    cx: 318,
    cy: 255,
  },
  {
    id: "andhra-karnataka",
    name: "Andhra & Karnataka",
    temples: ["Tirupati Balaji", "Srisailam", "Udupi Krishna", "Kollur Mookambika", "Dharmasthala"],
    recommendedYatraSlug: "tirupati-balaji-darshan",
    recommendedYatraTitle: "Tirupati Balaji Darshan (3D/2N)",
    cx: 175,
    cy: 375,
  },
  {
    id: "tamil-kerala",
    name: "Tamil Nadu & Kerala",
    temples: ["Rameswaram", "Madurai Meenakshi", "Kanyakumari", "Srirangam", "Guruvayur", "Padmanabhaswamy"],
    recommendedYatraSlug: "rameswaram-madurai-kanyakumari",
    recommendedYatraTitle: "Rameswaram–Madurai–Kanyakumari (6D/5N)",
    cx: 192,
    cy: 452,
  },
];
