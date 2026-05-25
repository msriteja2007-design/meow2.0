import { CatProfile, FeedingSchedule, DiaryEntry, HealthUpdate, Expense, CatReminder } from './types';

export interface BreedFact {
  id: string;
  name: string;
  personality: string;
  grooming: string;
  foodNeeds: string;
  commonIssues: string;
  careTips: string;
  emoji: string;
  coverImage: string;
}

export interface CatVideo {
  id: string;
  title: string;
  category: 'Care' | 'Grooming' | 'Feeding' | 'Training' | 'Funny' | 'Kitten Care';
  duration: string;
  creator: string;
  videoUrl: string; // youtube links or similar
  thumbnailUrl: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'Food' | 'Toys' | 'Litter' | 'Grooming' | 'Scratching' | 'Beds' | 'Affiliate';
  price: string;
  rating: number;
  imageUrl: string;
  isSponsored: boolean;
  affiliateUrl: string;
  sellerName: string;
}

export const BREED_FACTS: BreedFact[] = [
  {
    id: 'persian',
    name: 'Persian',
    emoji: '🦁',
    personality: 'Quiet, sweet-tempered, and dignified. Persians are docile and prefer calm, serene households where they are treated gently.',
    grooming: 'High maintenance. Requires daily brushing with a metal comb to prevent mats and tangles, plus regular ear and eye cleaning.',
    foodNeeds: 'Prone to hairballs. Prefers high-moisture canned wet food or custom hairball-control kibbles due to flat face (brachycephalic) structure.',
    commonIssues: 'Polycystic kidney disease (PKD), progressive retinal atrophy (PRA), breathing difficulties, and tear duct overflow.',
    careTips: 'Keep indoors to protect their luxurious coat. Wipe tear stains daily with a warm, damp cloth and ensure low-rim feeding bowls.',
    coverImage: 'https://images.unsplash.com/photo-1618826411640-d6df44dd3f7a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'orange-tabby',
    name: 'Orange Tabby',
    emoji: '🍊',
    personality: 'Outgoing, vocal, and extremely affectionate. Often described as bold, energetic, and highly food-motivated with big characters.',
    grooming: 'Moderate. A good brush twice a week will keep their coat shiny and distribute skin oils nicely.',
    foodNeeds: 'High energy! Requires portion control as orange tabbies are notorious for overeating and weight gain.',
    commonIssues: 'Obesity, dental issues, and skin freckles (lentigo) on gums, nose, and lips which are harmless but common.',
    careTips: 'Provide food puzzles and interactive lasers to keep them active. Don\'t surrender to their food begging!',
    coverImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'siamese',
    name: 'Siamese',
    emoji: '🐾',
    personality: 'Extremely vocal, social, and intelligent. Siamese cats love chatting and will follow you from room to room demanding attention.',
    grooming: 'Low maintenance. Their short, fine coat needs only occasional brushing.',
    foodNeeds: 'Lean, active proteins. They need high-quality proteins to maintain their elegant, lean muscle structure.',
    commonIssues: 'Respiratory infections, amyloidosis, and congenital heart defects. Some have slight squinting eyes (strabismus).',
    careTips: 'Never leave them alone for long periods. Provide highly interactive toys, climbing trees, and chat back to them!',
    coverImage: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'maine-coon',
    name: 'Maine Coon',
    emoji: '🦁',
    personality: 'The "Gentle Giants" of feline world. Highly intelligent, playful, friendly with kids/dogs, and fascinated by water.',
    grooming: 'High. Thick double coat with fluffy ear-tufts needs careful combing 2-3 times a week, especially around hind legs.',
    foodNeeds: 'Needs high-calorie diet with joint care supplements (glucosamine) to support their massive skeletal frame.',
    commonIssues: 'Hypertrophic cardiomyopathy (HCM), hip dysplasia, and spinal muscular atrophy.',
    careTips: 'Provide large sturdy scratchers and high-walled litter boxes. Let them play with safe running faucet water streams.',
    coverImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bengal',
    name: 'Bengal',
    emoji: '🐆',
    personality: 'Highly active, confident, and wild-looking. Exceedingly athletic, they love jumping, climbing high, and swimming.',
    grooming: 'Low. Short, sleek coat sheds very little and only needs weekly grooming.',
    foodNeeds: 'Active raw diet or high-protein dry kibble to fuel their high athletic demand and fast metabolism.',
    commonIssues: 'Progressive retinal atrophy (PRA), cataracts, and hypertrophic cardiomyopathy.',
    careTips: 'Essential to provide tall cat shelves, cat running wheels, or daily leash-walks to channel their intense jungle energy.',
    coverImage: 'https://images.unsplash.com/photo-1574158622643-69d34d72650a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ragdoll',
    name: 'Ragdoll',
    emoji: '🧸',
    personality: 'Fluffy lap cats who literally go limp like a ragdoll when held. Incredibly sweet, quiet, and trusting.',
    grooming: 'Moderate to high. Soft fur resists matting but requires thorough weekly grooming using soft-bristle brushes.',
    foodNeeds: 'Prone to urinary blockages. Needs high hydration content with wet food meals and constant clean fresh water.',
    commonIssues: 'Hypertrophic cardiomyopathy (HCM) and bladder stones.',
    careTips: 'Must remain strictly indoors due to their extremely trusting and defense-free nature. Keep them away from tall heights as they aren\'t standard jumpers.',
    coverImage: 'https://images.unsplash.com/photo-1513360309081-36f5e878fc11?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'indie',
    name: 'Indian/Indie Cat',
    emoji: '🐈',
    personality: 'Extremely resilient, alert, playful, and adaptive. Possess strong hunting instincts but form fierce, deep long-term bonds with families.',
    grooming: 'Minimal. Short, single-layered coat needs brushing once every 10 days.',
    foodNeeds: 'Vitamins-rich omnivorous/carnivorous diet. Thrives on high-quality home-cooked plain fish, chicken, or standard commercial kibble.',
    commonIssues: 'Very sturdy genetic pool with high immunity! Chiefly prone to standard outdoor viral infections if unvaccinated.',
    careTips: 'Provide standard scratching posts, clean water, and timely vaccination. Great for first-time busy parents due to low maintenance.',
    coverImage: 'https://images.unsplash.com/photo-1611267254323-4db7b39c732c?auto=format&fit=crop&w=600&q=80',
  }
];

export const CAT_VIDEOS: CatVideo[] = [
  {
    id: 'v1',
    title: 'Essential Cat Care Guide: Grooming, Litter, and Nutrition',
    category: 'Care',
    duration: '12:40',
    creator: 'Jackson Galaxy',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'v2',
    title: 'How to Brush and Bathe Your Persian / Long-haired Cats',
    category: 'Grooming',
    duration: '08:15',
    creator: 'Cat Care Academy',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618826411640-d6df44dd3f7a?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'v3',
    title: 'Perfect Cat Nutrition: Dry vs Wet Food Schedules',
    category: 'Feeding',
    duration: '10:30',
    creator: 'The Vet Vlog',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'v4',
    title: 'Step-by-Step Guide to Clicker Training for Kittens',
    category: 'Training',
    duration: '06:45',
    creator: 'Cat School Clicker Training',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'v5',
    title: 'Ultimate Compilation of Cats Doing Funny Things',
    category: 'Funny',
    duration: '15:20',
    creator: 'Feline Friends TV',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513360309081-36f5e878fc11?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'v6',
    title: 'Caring for a 2-Month-Old Orphaned Kitten: Tips & Milk Diet',
    category: 'Kitten Care',
    duration: '14:10',
    creator: 'Kitten Lady',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1611267254323-4db7b39c732c?auto=format&fit=crop&w=320&q=80'
  }
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'p1',
    name: 'Purrfect Feast Premium Wet Salmon & Chicken Jelly',
    category: 'Food',
    price: '$18.99',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=120&q=80',
    isSponsored: true,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'Whiskers Global Corp'
  },
  {
    id: 'p2',
    name: 'Interactive Catch-the-Mouse Laser Spinning Toy',
    category: 'Toys',
    price: '$12.49',
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=120&q=80',
    isSponsored: false,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'MeowToys Ltd'
  },
  {
    id: 'p3',
    name: 'Odor-Lock Clumping Lavender Tofu Litter (6kg)',
    category: 'Litter',
    price: '$15.00',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=120&q=80',
    isSponsored: true,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'EcoLitter Labs'
  },
  {
    id: 'p4',
    name: 'Self-Shedding High Density Slicker Wire Brush',
    category: 'Grooming',
    price: '$8.99',
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=120&q=80',
    isSponsored: false,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'Paws & Comb'
  },
  {
    id: 'p5',
    name: 'Sisal Rope Cat Tree Tower & Double Scratching Post',
    category: 'Scratching',
    price: '$45.99',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=120&q=80',
    isSponsored: false,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'Feline Woodworks'
  },
  {
    id: 'p6',
    name: 'Orthopedic Calming Deep Sleep Faux Fur Nest Bed',
    category: 'Beds',
    price: '$29.99',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1535268647977-a403b69fc7ae?auto=format&fit=crop&w=120&q=80',
    isSponsored: true,
    affiliateUrl: 'https://amazon.com',
    sellerName: 'ComfyCat Co'
  }
];

// Default sample models for the simulator's standard prefilled structures
export const DEFAULT_CAT: CatProfile = {
  catId: 'sample-cat',
  userId: 'user-123',
  catName: 'Milo',
  breed: 'Orange Tabby',
  age: '2 years, 3 months',
  gender: 'Male',
  // Compute approximate next birthday based on current simulated time 2026-05-25T15:18:07Z
  // Let's set birthdate to 2024-03-15, meaning Milo is ~2.2 years, birthday is March 15th
  birthday: '2024-03-15',
  photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
  favoriteFood: 'Fresh Salmon Pate & Shrimp Treats',
  foodAllergies: 'Grains & Gluten',
  healthNotes: 'Slight sensitivity in tummy. Needs strict food scheduling.',
  vaccinationStatus: 'Fully Vaccinated',
  dewormingStatus: 'Up to Date',
  neuteredStatus: 'Neutered/Spayed',
  vetName: 'Dr. Sarah Williams',
  vetContact: '+1 (555) 345-6789',
  createdAt: '2026-01-10T11:00:00Z',
  updatedAt: '2026-05-24T10:00:00Z'
};

export const DEFAULT_FEEDINGS: FeedingSchedule[] = [
  {
    scheduleId: 'f1',
    userId: 'user-123',
    catId: 'sample-cat',
    mealType: 'Morning',
    foodName: 'Kitten Salmon Kibbles',
    quantity: '50g',
    foodBrand: 'Royal Canin',
    time: '07:30',
    notes: 'Serve with fresh clean bowl of lukewarm water',
    reminderEnabled: true
  },
  {
    scheduleId: 'f2',
    userId: 'user-123',
    catId: 'sample-cat',
    mealType: 'Afternoon',
    foodName: 'Wet Gourmet Tuna Can',
    quantity: '80g',
    foodBrand: 'Whiskas',
    time: '13:00',
    notes: 'Add water to keep Milo well-hydrated',
    reminderEnabled: false
  },
  {
    scheduleId: 'f3',
    userId: 'user-123',
    catId: 'sample-cat',
    mealType: 'Night',
    foodName: 'Hypoallergenic Stew',
    quantity: '60g',
    foodBrand: 'Hill\'s Science Diet',
    time: '20:00',
    notes: 'Wait until Milo settles after active evening play',
    reminderEnabled: true
  },
  {
    scheduleId: 'f4',
    userId: 'user-123',
    catId: 'sample-cat',
    mealType: 'Treats',
    foodName: 'Freeze-Dried Chicken Flakes',
    quantity: '10g',
    foodBrand: 'Orijen',
    time: '17:00',
    notes: 'Reward only for training and clicker practices',
    reminderEnabled: true
  }
];

export const DEFAULT_DIARY: DiaryEntry[] = [
  {
    diaryId: 'd1',
    userId: 'user-123',
    catId: 'sample-cat',
    date: '2026-05-25',
    mood: 'playful',
    activityNotes: 'Milo chased the flying laser toy for 25 minutes! He was extremely active today, jumping from the big bookshelf setup right into my lap for cuddles.',
    foodEaten: 'Finished his full morning kibbles and afternoon wet canned fish without leaving anything.',
    waterNotes: 'Drank around three-quarters of his water fountain bowl.',
    poopPeeNotes: 'Poop was solid, clean color. Pee looks fully normal, twice today.',
    symptomsNotes: 'No sneezing, eyes are clear, skin feels cool and warm as usual.',
    mediaUrls: [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1513360309081-36f5e878fc11?auto=format&fit=crop&w=300&q=80'
    ],
    createdAt: '2026-05-25T14:30:00Z'
  },
  {
    diaryId: 'd2',
    userId: 'user-123',
    catId: 'sample-cat',
    date: '2026-05-24',
    mood: 'sleepy',
    activityNotes: 'Rained all afternoon, so Milo spent the whole day curled inside his faux-fur sleeping box, barely woke up for treats. Such a lazy cute boy.',
    foodEaten: 'Ate well, leaving about 10g of evening meals.',
    waterNotes: 'Moderate water intake.',
    poopPeeNotes: 'Litter cleaned once. All functions normal.',
    symptomsNotes: 'Slightly slow but normal for wet weather days.',
    mediaUrls: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=300&q=80'],
    createdAt: '2026-05-24T18:00:00Z'
  }
];

export const DEFAULT_HEALTH_STATUS: HealthUpdate = {
  healthId: 'h1',
  userId: 'user-123',
  catId: 'sample-cat',
  date: '2026-05-24',
  weight: '4.8 kg',
  appetiteLevel: 'Good',
  energyLevel: 'Normal',
  symptoms: 'Healthy, glossy coat. Clear shining yellow eyes.',
  medicineGiven: 'Monthly deworming tablet (Interceptor Plus) administered.',
  vetAdvice: 'Maintain weight between 4.5kg and 5kg. Brush teeth twice a week.',
  photoUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
  notes: 'Overall perfectly growing, active, highly responsive to calling.',
  createdAt: '2026-05-24T10:30:00Z'
};

export const DEFAULT_EXPENSES: Expense[] = [
  {
    expenseId: 'e1',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Royal Canin Salmon Grain-Free Kibble & Wet Soup',
    category: 'Food',
    amount: 58.50,
    date: '2026-05-18',
    notes: 'Bought 3kg bags with promotional coupons',
    billPhotoUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=150&q=80',
    createdAt: '2026-05-18T10:00:00Z'
  },
  {
    expenseId: 'e2',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Dr. Sarah Checkup & Annual Rabies Booster Shot',
    category: 'Vet',
    amount: 110.00,
    date: '2026-05-05',
    notes: 'Includes diagnostic fee and booster vaccines',
    billPhotoUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=150&q=80',
    createdAt: '2026-05-05T12:00:00Z'
  },
  {
    expenseId: 'e3',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Cozy Sleeping Velvet Faux Nest & Laser Ball',
    category: 'Toys',
    amount: 32.25,
    date: '2026-05-20',
    notes: 'Milo is currently playing inside this lovely bed nest',
    billPhotoUrl: '',
    createdAt: '2026-05-20T17:00:00Z'
  },
  {
    expenseId: 'e4',
    userId: 'user-123',
    catId: 'sample-cat',
    title: '6kg Clumping Clay-Free Tofu Litter Lavender',
    category: 'Litter',
    amount: 19.99,
    date: '2026-05-22',
    notes: 'Two bags, outstanding odor trapping properties',
    billPhotoUrl: '',
    createdAt: '2026-05-22T09:00:00Z'
  }
];

export const DEFAULT_REMINDERS: CatReminder[] = [
  {
    reminderId: 'r1',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Morning Feed & Water Refresh',
    category: 'Feeding',
    date: '2026-05-26',
    time: '07:30',
    repeatOption: 'Daily',
    notificationEnabled: true,
    createdAt: '2026-05-24T12:00:00Z'
  },
  {
    reminderId: 'r2',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Litter Box Cleaning & Deodorizing',
    category: 'Litter Cleaning',
    date: '2026-05-26',
    time: '09:00',
    repeatOption: 'Daily',
    notificationEnabled: true,
    createdAt: '2026-05-24T12:00:00Z'
  },
  {
    reminderId: 'r3',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Weekly Coat Brushing & Nail Clipping',
    category: 'Grooming',
    date: '2026-05-28',
    time: '18:00',
    repeatOption: 'Weekly',
    notificationEnabled: true,
    createdAt: '2026-05-24T12:00:00Z'
  },
  {
    reminderId: 'r4',
    userId: 'user-123',
    catId: 'sample-cat',
    title: 'Vet Vet Williams (Booster Shot Follow-up)',
    category: 'Vet Visit',
    date: '2026-06-15',
    time: '11:30',
    repeatOption: 'None',
    notificationEnabled: true,
    createdAt: '2026-05-24T12:00:00Z'
  }
];
