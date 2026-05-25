export interface User {
  userId: string;
  ownerName: string;
  email: string;
  createdAt: string;
}

export interface CatProfile {
  catId: string;
  userId: string;
  catName: string;
  breed: string;
  age: string;
  gender: 'Male' | 'Female';
  birthday: string;
  photoUrl: string;
  favoriteFood: string;
  foodAllergies: string;
  healthNotes: string;
  vaccinationStatus: 'Fully Vaccinated' | 'Partially Vaccinated' | 'Not Vaccinated';
  dewormingStatus: 'Up to Date' | 'Overdue';
  neuteredStatus: 'Neutered/Spayed' | 'Intact';
  vetName: string;
  vetContact: string;
  createdAt: string;
  updatedAt: string;
}

export interface FeedingSchedule {
  scheduleId: string;
  userId: string;
  catId: string;
  mealType: 'Morning' | 'Afternoon' | 'Night' | 'Treats' | 'Water';
  foodName: string;
  quantity: string;
  foodBrand: string;
  time: string;
  notes: string;
  reminderEnabled: boolean;
}

export interface DiaryEntry {
  diaryId: string;
  userId: string;
  catId: string;
  date: string;
  mood: 'playful' | 'sleepy' | 'angry' | 'cuddly' | 'sick' | 'active';
  activityNotes: string;
  foodEaten: string;
  waterNotes: string;
  poopPeeNotes: string;
  symptomsNotes: string;
  mediaUrls: string[];
  createdAt: string;
}

export interface HealthUpdate {
  healthId: string;
  userId: string;
  catId: string;
  date: string;
  weight: string; // e.g. "4.5 kg"
  appetiteLevel: 'Good' | 'Fair' | 'Poor';
  energyLevel: 'High' | 'Normal' | 'Lethargic';
  symptoms: string;
  medicineGiven: string;
  vetAdvice: string;
  photoUrl: string;
  notes: string;
  createdAt: string;
}

export interface Expense {
  expenseId: string;
  userId: string;
  catId: string;
  title: string;
  category: 'Food' | 'Vet' | 'Medicine' | 'Grooming' | 'Toys' | 'Litter' | 'Accessories' | 'Other';
  amount: number;
  date: string;
  notes: string;
  billPhotoUrl: string;
  createdAt: string;
}

export interface CatReminder {
  reminderId: string;
  userId: string;
  catId: string;
  title: string;
  category: 'Feeding' | 'Water Change' | 'Litter Cleaning' | 'Grooming' | 'Vet Visit' | 'Vaccination' | 'Deworming' | 'Flea/Tick Check' | 'Medicine' | 'Birthday';
  date: string;
  time: string;
  repeatOption: 'None' | 'Daily' | 'Weekly' | 'Monthly';
  notificationEnabled: boolean;
  createdAt: string;
}
