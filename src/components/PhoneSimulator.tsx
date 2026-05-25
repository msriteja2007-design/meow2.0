import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cat, Heart, Clock, Calendar, Shield, DollarSign, BookOpen, Video, 
  ShoppingBag, Settings, LogOut, Trash2, Plus, Edit, PlusCircle, 
  CheckCircle, AlertTriangle, AlertCircle, Sparkles, User as UserIcon, 
  Cake, Droplets, Bell, Camera, ChevronRight, Play, ExternalLink, 
  Smile, ChevronLeft, ClipboardList, Info, HelpCircle
} from 'lucide-react';
import { 
  User, CatProfile, FeedingSchedule, DiaryEntry, HealthUpdate, Expense, CatReminder 
} from '../types';
import { 
  BREED_FACTS, CAT_VIDEOS, STORE_PRODUCTS, 
  DEFAULT_CAT, DEFAULT_FEEDINGS, DEFAULT_DIARY, DEFAULT_HEALTH_STATUS, DEFAULT_EXPENSES, DEFAULT_REMINDERS 
} from '../mockData';

export default function PhoneSimulator() {
  // --- Persistent State Initialization ---
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mm_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [catProfile, setCatProfile] = useState<CatProfile | null>(() => {
    const saved = localStorage.getItem('mm_cat_profile');
    return saved ? JSON.parse(saved) : DEFAULT_CAT;
  });

  const [feedings, setFeedings] = useState<FeedingSchedule[]>(() => {
    const saved = localStorage.getItem('mm_feedings');
    return saved ? JSON.parse(saved) : DEFAULT_FEEDINGS;
  });

  const [diaries, setDiaries] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem('mm_diaries');
    return saved ? JSON.parse(saved) : DEFAULT_DIARY;
  });

  const [healthUpdates, setHealthUpdates] = useState<HealthUpdate[]>(() => {
    const saved = localStorage.getItem('mm_health_updates');
    if (saved) return JSON.parse(saved);
    return [DEFAULT_HEALTH_STATUS];
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('mm_expenses');
    return saved ? JSON.parse(saved) : DEFAULT_EXPENSES;
  });

  const [reminders, setReminders] = useState<CatReminder[]>(() => {
    const saved = localStorage.getItem('mm_reminders');
    return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
  });

  // --- UI Navigation State ---
  // If user is logged out, show welcome / login. Otherwise show main portal.
  const [currentScreen, setCurrentScreen] = useState<string>(() => {
    const userSaved = localStorage.getItem('mm_user');
    return userSaved ? 'dashboard' : 'welcome';
  });
  
  const [activeTab, setActiveTab] = useState<'home' | 'diary' | 'health' | 'expenses' | 'profile'>('home');
  const [activeSubScreen, setActiveSubScreen] = useState<string | null>(null); // 'feeding', 'reminders', 'facts', 'videos', 'store', 'settings'

  // --- Auth & Session Fields ---
  const [authEmail, setAuthEmail] = useState('msriteja2007@gmail.com');
  const [authPassword, setAuthPassword] = useState('password123');
  const [authOwner, setAuthOwner] = useState('Sriteja');
  const [authIsRegistering, setAuthIsRegistering] = useState(false);
  const [authError, setAuthError] = useState('');

  // --- Form Insertion/Editing States ---
  const [editingFeeding, setEditingFeeding] = useState<Partial<FeedingSchedule> | null>(null);
  const [editingReminder, setEditingReminder] = useState<Partial<CatReminder> | null>(null);
  const [editingExpense, setEditingExpense] = useState<Partial<Expense> | null>(null);
  const [editingHealthUpdate, setEditingHealthUpdate] = useState<Partial<HealthUpdate> | null>(null);
  const [editingDiary, setEditingDiary] = useState<Partial<DiaryEntry> | null>(null);
  const [editingCatProfile, setEditingCatProfile] = useState<Partial<CatProfile> | null>(null);

  // --- Push Notification Center Simulation ---
  const [notifications, setNotifications] = useState<{ id: string; message: string; duration: number }[]>([]);

  const triggerNotification = (msg: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message: msg, duration: 4000 }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // --- Effect: Sync back with localStorage ---
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('mm_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('mm_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('mm_cat_profile', JSON.stringify(catProfile));
  }, [catProfile]);

  useEffect(() => {
    localStorage.setItem('mm_feedings', JSON.stringify(feedings));
  }, [feedings]);

  useEffect(() => {
    localStorage.setItem('mm_diaries', JSON.stringify(diaries));
  }, [diaries]);

  useEffect(() => {
    localStorage.setItem('mm_health_updates', JSON.stringify(healthUpdates));
  }, [healthUpdates]);

  useEffect(() => {
    localStorage.setItem('mm_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('mm_reminders', JSON.stringify(reminders));
  }, [reminders]);

  // --- Helper: Age & Birthday Countdown Engines ---
  const birthdayObj = catProfile?.birthday ? new Date(catProfile.birthday) : new Date('2024-03-15');
  
  const getAgeString = (dob: Date) => {
    const today = new Date('2026-05-25T15:18:07Z');
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    if (months < 0) {
      years--;
      months += 12;
    }
    return `${years} yrs, ${months} mos`;
  };

  const getBirthdayCountdownDetails = (dob: Date) => {
    const today = new Date('2026-05-25T15:18:07Z');
    
    // Set birthday to this current year
    let nextBday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
    
    // If it has already passed this year, set it to next year
    if (nextBday < today) {
      nextBday.setFullYear(today.getFullYear() + 1);
    }
    
    // Difference in milliseconds
    const diffTime = nextBday.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const nextAge = nextBday.getFullYear() - dob.getFullYear();
    const isToday = today.getMonth() === dob.getMonth() && today.getDate() === dob.getDate();
    
    return { daysLeft: diffDays, nextAge, isToday };
  };

  const countdown = getBirthdayCountdownDetails(birthdayObj);

  // --- Auth Management Simulated Actions ---
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authPassword) {
      setAuthError('Please enter email and password.');
      return;
    }
    if (authIsRegistering && !authOwner) {
      setAuthError('Please enter your owner name.');
      return;
    }
    
    setAuthError('');
    const simUser: User = {
      userId: 'user-123',
      ownerName: authIsRegistering ? authOwner : 'Sriteja',
      email: authEmail,
      createdAt: new Date().toISOString()
    };
    setCurrentUser(simUser);
    
    if (authIsRegistering) {
      triggerNotification(`Purr-fect! Welcome ${simUser.ownerName} to MeowMate.`);
      // Redirect directly to Cat Profile Setup
      setCurrentScreen('cat_setup');
    } else {
      triggerNotification(`Welcome back, ${simUser.ownerName}!`);
      setCurrentScreen('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('welcome');
    setActiveTab('home');
    setActiveSubScreen(null);
    triggerNotification('Logged out successfully.');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you deeply sure you want to delete your MeowMate account? All kitty records will be erased.')) {
      localStorage.clear();
      setCurrentUser(null);
      setCatProfile(DEFAULT_CAT);
      setFeedings(DEFAULT_FEEDINGS);
      setDiaries(DEFAULT_DIARY);
      setHealthUpdates([DEFAULT_HEALTH_STATUS]);
      setExpenses(DEFAULT_EXPENSES);
      setReminders(DEFAULT_REMINDERS);
      setCurrentScreen('welcome');
      triggerNotification('Account permanently deleted.');
    }
  };

  // --- Profile Picture Chooser Simulator ---
  const catPhotoPresets = [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80', // orange
    'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=400&q=80', // siamese
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=400&q=80', // maine coon
    'https://images.unsplash.com/photo-1574158622643-69d34d72650a?auto=format&fit=crop&w=400&q=80', // bengal
    'https://images.unsplash.com/photo-1513360309081-36f5e878fc11?auto=format&fit=crop&w=400&q=80', // ragdoll
    'https://images.unsplash.com/photo-1611267254323-4db7b39c732c?auto=format&fit=crop&w=400&q=80'  // grey
  ];

  const triggerMockPhotoUpload = (setFormState: React.Dispatch<React.SetStateAction<any>>) => {
    const randomUrl = catPhotoPresets[Math.floor(Math.random() * catPhotoPresets.length)];
    setFormState(prev => ({ ...prev, photoUrl: randomUrl }));
    triggerNotification('📸 Simulated: Camera capture & Firebase Storage upload succeeded');
  };

  const triggerBillPhotoUpload = (setFormState: React.Dispatch<React.SetStateAction<any>>) => {
    setFormState(prev => ({ ...prev, billPhotoUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=150&q=80' }));
    triggerNotification('🧾 Bill receipt uploaded to Firebase Storage');
  };

  // --- Category Expense Accumulators & Stats ---
  const currentMonthStr = '2026-05';
  const getExpenseSummary = () => {
    let monthlyTotal = 0;
    let yearlyTotal = 0;
    const categoryTotals: Record<string, number> = {
      Food: 0, Vet: 0, Medicine: 0, Grooming: 0, Toys: 0, Litter: 0, Accessories: 0, Other: 0
    };

    expenses.forEach(e => {
      const amt = Number(e.amount) || 0;
      if (e.date.startsWith(currentMonthStr)) {
        monthlyTotal += amt;
        categoryTotals[e.category] = (categoryTotals[e.category] || 0) + amt;
      }
      if (e.date.startsWith('2026')) {
        yearlyTotal += amt;
      }
    });

    return { monthlyTotal, yearlyTotal, categoryTotals };
  };

  const expenseSummary = getExpenseSummary();

  return (
    <div id="meowmate_phone_mock" className="relative w-full max-w-[410px] h-[820px] bg-amber-50/10 border-8 border-rose-100 rounded-[48px] shadow-2xl overflow-hidden flex flex-col font-sans select-none mx-auto sm:max-h-[820px]">
      
      {/* --- Phone Header (Notch, Battery, Time) --- */}
      <div className="absolute top-0 inset-x-0 h-11 bg-rose-50 border-b border-rose-100 flex items-center justify-between px-6 z-50">
        <span className="text-xs font-semibold text-rose-500">15:18</span>
        {/* Notch */}
        <div className="w-28 h-5 bg-rose-100 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
        </div>
        <div className="flex items-center space-x-1">
          <Droplets className="w-3.5 h-3.5 text-rose-400" />
          <span className="text-[10px] text-rose-400 font-bold">94%</span>
          <div className="w-6 h-3.5 bg-rose-200 rounded-md border border-rose-300 p-0.5 flex">
            <div className="h-full w-[90%] bg-emerald-400 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* --- In-App Simulated Alerts Overlay --- */}
      <div className="absolute top-14 inset-x-0 px-4 space-y-2 z-50 pointer-events-none">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div 
              key={n.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="w-full bg-rose-900/90 text-white rounded-2xl p-3 shadow-xl flex items-center space-x-2 text-xs backdrop-blur-md border border-rose-800"
            >
              <Sparkles className="w-4 h-4 text-amber-200 flex-shrink-0 animate-bounce" />
              <div className="flex-1 font-medium">{n.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* --- Phone Canvas / Main Content --- */}
      <div className="flex-1 mt-11 bg-[#FFFDF9] overflow-y-auto pb-24 scrollbar-none">
        
        {/* VIEW 1: WELCOME SCREEN */}
        {currentScreen === 'welcome' && (
          <div className="h-full flex flex-col justify-between p-8 text-center bg-gradient-to-b from-[#FFEBEB] via-[#FFFDF9] to-[#FFF8F3]">
            <div className="my-auto space-y-6">
              <div className="relative inline-block">
                <div className="w-32 h-32 bg-rose-100 rounded-[40px] flex items-center justify-center shadow-lg border-2 border-rose-200 mx-auto">
                  <span className="text-7xl">🐱</span>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-amber-400 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5 fill-current" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-[#5D4037] tracking-tight">MeowMate</h1>
                <p className="text-sm font-medium text-rose-400 mt-2">“Your cat’s daily care companion”</p>
              </div>
              <p className="text-xs text-[#8D6E63] leading-relaxed max-w-xs mx-auto">
                Easily monitor, organize, log schedules, and track development parameters of your feline family member.
              </p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => { setAuthIsRegistering(false); setCurrentScreen('auth'); }}
                className="w-full bg-[#FF9494] hover:bg-[#FF8080] text-white py-3.5 rounded-2xl font-bold shadow-md shadow-rose-200 transition-all flex items-center justify-center space-x-2 border border-rose-300"
              >
                <span>Login Securely</span>
              </button>
              <button 
                onClick={() => { setAuthIsRegistering(true); setCurrentScreen('auth'); }}
                className="w-full bg-[#FFD4B2] hover:bg-[#FFC499] text-[#5D4037] py-3.5 rounded-2xl font-bold transition-all border border-amber-200"
              >
                Create Nest Account (Register)
              </button>
              <div className="text-[10px] text-gray-400">
                MeowMate Core Mobile Framework App running Flutter simulator
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: LOGIN / REGISTER */}
        {currentScreen === 'auth' && (
          <div className="p-6 min-h-full flex flex-col bg-amber-50/10">
            <button 
              onClick={() => setCurrentScreen('welcome')}
              className="self-start text-[#8D6E63] text-xs font-semibold flex items-center space-x-1 py-2"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back</span>
            </button>

            <div className="text-center my-6">
              <span className="text-4xl">🐾</span>
              <h2 className="text-2xl font-black text-[#5D4037] mt-2">
                {authIsRegistering ? 'Join MeowMate' : 'Welcome Back'}
              </h2>
              <p className="text-xs text-[#8D6E63] mt-1">
                {authIsRegistering ? 'Setup a complete dairy & vaccination checklist' : 'Retrieve your cat profile & dashboard schedules'}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4 bg-white p-5 rounded-3xl border border-rose-100 shadow-sm flex-1">
              {authError && (
                <div className="bg-rose-50 text-rose-600 text-[11px] p-2 rounded-xl flex items-center space-x-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
              
              {authIsRegistering && (
                <div>
                  <label className="block text-[10px] font-black uppercase text-[#8D6E63] mb-1">Your Name (Parent)</label>
                  <input 
                    type="text"
                    value={authOwner}
                    onChange={e => setAuthOwner(e.target.value)}
                    placeholder="e.g. Sriteja"
                    className="w-full px-4 py-3 rounded-xl border border-rose-100 bg-amber-50/20 text-xs focus:ring-1 focus:ring-rose-300 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] font-black uppercase text-[#8D6E63] mb-1">Email Coordinates</label>
                <input 
                  type="email"
                  value={authEmail}
                  onChange={e => setAuthEmail(e.target.value)}
                  placeholder="msriteja2007@gmail.com"
                  className="w-full px-4 py-3 rounded-xl border border-rose-100 bg-amber-50/20 text-xs focus:ring-1 focus:ring-rose-300 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-[#8D6E63] mb-1">Secret Key / Password</label>
                <input 
                  type="password"
                  value={authPassword}
                  onChange={e => setAuthPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-rose-100 bg-amber-50/20 text-xs focus:ring-1 focus:ring-rose-300 focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#FF9494] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-transform hover:scale-[1.01]"
              >
                {authIsRegistering ? 'Begin Cat Registration ✨' : 'Enter Home Dashboard 🐾'}
              </button>

              <div className="pt-2 border-t border-dashed border-rose-100 flex items-center justify-between">
                <button 
                  type="button"
                  onClick={() => {
                    triggerNotification(`Reset code dispatched to: ${authEmail}`);
                  }}
                  className="text-[10px] text-rose-400 hover:underline font-bold"
                >
                  Forgot Password?
                </button>
                <button 
                  type="button"
                  onClick={() => setAuthIsRegistering(prev => !prev)}
                  className="text-[10px] text-[#5D4037] hover:underline font-bold"
                >
                  {authIsRegistering ? 'Have an account? Login' : 'New? Register'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* VIEW 3: CAT PROFILE SETUP */}
        {currentScreen === 'cat_setup' && (
          <div className="p-5">
            <h2 className="text-xl font-black text-[#5D4037] mb-2">Setup Cat Profile</h2>
            <p className="text-xs text-[#8D6E63] mb-4">Introduce your fuzzy royalty to the MeowMate portal!</p>
            
            <div className="bg-white p-5 rounded-3xl border border-rose-100 space-y-4 shadow-sm mb-6">
              
              {/* Photo Preset Selector simulating upload */}
              <div className="text-center space-y-2">
                <div className="relative inline-block">
                  <img 
                    src={catProfile?.photoUrl || DEFAULT_CAT.photoUrl} 
                    alt="Kitty" 
                    className="w-24 h-24 rounded-full object-cover border-4 border-rose-100 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <button 
                    onClick={() => triggerMockPhotoUpload(setCatProfile as any)}
                    className="absolute bottom-0 right-0 bg-[#FFD4B2] hover:bg-amber-100 text-[#5D4037] p-2 rounded-full border-2 border-white shadow shadow-rose-200"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-[10px] text-[#8D6E63] font-bold">Tap to capture cat photo</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Cat Name</label>
                  <input 
                    type="text" 
                    value={catProfile?.catName || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, catName: e.target.value }) : null)}
                    placeholder="Milo" 
                    className="w-full px-3 py-2.5 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Breed/Type</label>
                  <select 
                    value={catProfile?.breed || 'Orange Tabby'}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, breed: e.target.value }) : null)}
                    className="w-full px-3 py-2.5 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  >
                    {BREED_FACTS.map(f => (
                      <option key={f.id} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Age Descriptor</label>
                  <input 
                    type="text" 
                    value={catProfile?.age || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, age: e.target.value }) : null)}
                    placeholder="2 years, 3 months" 
                    className="w-full px-3 py-2.5 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Gender</label>
                  <div className="flex bg-rose-50 p-1 rounded-xl">
                    <button 
                      type="button"
                      onClick={() => setCatProfile(p => p ? { ...p, gender: 'Male' } : null)}
                      className={`flex-1 text-center py-1 rounded-lg text-xs font-bold transition-colors ${catProfile?.gender === 'Male' ? 'bg-[#FF9494] text-white' : 'text-[#8D6E63]'}`}
                    >
                      Male
                    </button>
                    <button 
                      type="button"
                      onClick={() => setCatProfile(p => p ? { ...p, gender: 'Female' } : null)}
                      className={`flex-1 text-center py-1 rounded-lg text-xs font-bold transition-colors ${catProfile?.gender === 'Female' ? 'bg-[#FF9494] text-white' : 'text-[#8D6E63]'}`}
                    >
                      Female
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Birthday (DOB)</label>
                <input 
                  type="date" 
                  value={catProfile?.birthday || ''}
                  onChange={e => setCatProfile(prev => prev ? ({ ...prev, birthday: e.target.value }) : null)}
                  className="w-full px-3 py-2.5 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Vet Details</label>
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="text" 
                    value={catProfile?.vetName || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, vetName: e.target.value }) : null)}
                    placeholder="Vet Name" 
                    className="px-3 py-2 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                  <input 
                    type="text" 
                    value={catProfile?.vetContact || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, vetContact: e.target.value }) : null)}
                    placeholder="Vet Contact" 
                    className="px-3 py-2 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#8D6E63] mb-1">Diet preferences & Allergies</label>
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="text" 
                    value={catProfile?.favoriteFood || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, favoriteFood: e.target.value }) : null)}
                    placeholder="Fav Food" 
                    className="px-3 py-2 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                  <input 
                    type="text" 
                    value={catProfile?.foodAllergies || ''}
                    onChange={e => setCatProfile(prev => prev ? ({ ...prev, foodAllergies: e.target.value }) : null)}
                    placeholder="Allergies" 
                    className="px-3 py-2 bg-amber-50/20 border border-rose-100 text-xs rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-t border-rose-50 pt-3 space-y-3">
                <span className="block text-[10px] font-bold text-[#8D6E63]">Medication Toggles</span>
                
                <div className="grid grid-cols-3 gap-1">
                  <button 
                    onClick={() => setCatProfile(p => p ? { ...p, vaccinationStatus: p.vaccinationStatus === 'Fully Vaccinated' ? 'Not Vaccinated' : 'Fully Vaccinated' } : null)}
                    className={`py-2 px-1 text-[9px] font-bold rounded-xl truncate border text-center ${catProfile?.vaccinationStatus === 'Fully Vaccinated' ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                  >
                    🏡 Vaccinated
                  </button>
                  <button 
                    onClick={() => setCatProfile(p => p ? { ...p, dewormingStatus: p.dewormingStatus === 'Up to Date' ? 'Overdue' : 'Up to Date' } : null)}
                    className={`py-2 px-1 text-[9px] font-bold rounded-xl truncate border text-center ${catProfile?.dewormingStatus === 'Up to Date' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                  >
                    💊 Dewormed
                  </button>
                  <button 
                    onClick={() => setCatProfile(p => p ? { ...p, neuteredStatus: p.neuteredStatus === 'Neutered/Spayed' ? 'Intact' : 'Neutered/Spayed' } : null)}
                    className={`py-2 px-1 text-[9px] font-bold rounded-xl truncate border text-center ${catProfile?.neuteredStatus === 'Neutered/Spayed' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
                  >
                    ✂️ Spayed/Neutered
                  </button>
                </div>
              </div>

              <button 
                onClick={() => {
                  triggerNotification('Cat profile synced with Firestore database successfully!');
                  setCurrentScreen('dashboard');
                }}
                className="w-full py-3 bg-[#FF9494] text-white font-black rounded-xl text-xs shadow-md shadow-rose-100 transition-colors"
              >
                Save Cat Profile & Enter Hub 🐱
              </button>
            </div>
          </div>
        )}

        {/* WORK BENCH OF PORTAL SCREENS: HOME / DIARY / HEALTH / EXPENSES / PROFILE */}
        {currentScreen === 'dashboard' && (
          <div className="p-4 space-y-4">
            
            {/* --- CORE TAB 1: HOME --- */}
            {activeTab === 'home' && !activeSubScreen && (
              <div className="space-y-4">
                
                {/* 1. Header Profile Box */}
                <div className="flex items-center justify-between bg-gradient-to-r from-[#FFF8F3] to-[#FFF1F2] p-4 rounded-3xl border border-rose-100 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={catProfile?.photoUrl || DEFAULT_CAT.photoUrl} 
                      alt="Cat Profile" 
                      className="w-14 h-14 rounded-2xl object-cover ring-4 ring-rose-100 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5Packed">
                        <span className="text-sm font-black text-[#5D4037]">{catProfile?.catName || 'Milo'}</span>
                        <span className="text-xs">{catProfile?.gender === 'Male' ? '👦' : '👧'}</span>
                      </div>
                      <p className="text-[10px] text-[#8D6E63] font-bold">{catProfile?.breed || 'Orange Tabby'} • {getAgeString(birthdayObj)}</p>
                      <button 
                        onClick={() => setActiveTab('profile')}
                        className="text-[9px] text-rose-400 underline font-bold text-left block"
                      >
                        Adjust stats
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl">🧸</span>
                    <p className="text-[9px] text-[#8D6E63] font-bold leading-tight">Welcome,<br/>{currentUser?.ownerName || 'Parent'}</p>
                  </div>
                </div>

                {/* 2. Birthday Countdown Card */}
                <div className="bg-gradient-to-br from-indigo-500/10 via-rose-500/10 to-amber-500/10 p-4 rounded-3xl border border-rose-100 shadow-sm relative overflow-hidden">
                  <div className="absolute right-1 -bottom-2 text-7xl opacity-15 pointer-events-none rotate-12">🎂</div>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="bg-[#FFEBEB] text-rose-500 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Countdown</span>
                      <h4 className="text-sm font-black text-[#5D4037] mt-1">
                        {countdown.isToday ? "🎉 Happy Birthday! 🎉" : "Birthday Countdown"}
                      </h4>
                      <p className="text-xs text-[#8D6E63]">
                        {countdown.isToday 
                          ? `${catProfile?.catName} is turning ${countdown.nextAge} years old today!` 
                          : `Turns ${countdown.nextAge} next. Give some extra salmon cans!`}
                      </p>
                    </div>
                    {!countdown.isToday && (
                      <div className="bg-white rounded-2xl px-3 py-1.5 border border-purple-100 text-center shadow-sm">
                        <span className="block text-lg font-black text-rose-500 animate-pulse">{countdown.daysLeft}</span>
                        <span className="text-[9px] font-bold text-gray-400">Days Left</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-3 bg-white/60 backdrop-blur-sm px-2.5 py-1.5 rounded-xl flex items-center justify-between text-[10px]">
                    <span className="text-[#8D6E63] flex items-center font-semibold">
                      <Bell className="w-3.5 h-3.5 mr-1 text-purple-400 animate-swing" /> Receive Birthday Notification Alert?
                    </span>
                    <input 
                      type="checkbox" 
                      defaultChecked 
                      onChange={() => triggerNotification('🔔 Activated birthday reminder! Sound preset is set to kitten-meow')}
                      className="accent-rose-400 w-3.5 h-3.5" 
                    />
                  </div>
                </div>

                {/* 3. Core Quick Links Dashboard Grid */}
                <div>
                  <h3 className="text-xs font-black uppercase text-[#8D6E63] mb-2 tracking-wider">Quick Care Center</h3>
                  <div className="grid grid-cols-4 gap-2.5">
                    {[
                      { id: 'feeding', icon: Clock, label: 'Feeding', bg: 'bg-amber-100 text-amber-600' },
                      { id: 'reminders', icon: Bell, label: 'Reminders', bg: 'bg-purple-100 text-purple-600' },
                      { id: 'diary', icon: ClipboardList, label: 'Diary', bg: 'bg-[#FFEBEB] text-[#FF9494]', isTab: true },
                      { id: 'health', icon: Shield, label: 'Health DB', bg: 'bg-blue-100 text-blue-600', isTab: true },
                      { id: 'expenses', icon: DollarSign, label: 'Expenses', bg: 'bg-emerald-110 text-emerald-600', isTab: true },
                      { id: 'facts', icon: BookOpen, label: 'Breed Facts', bg: 'bg-orange-100 text-orange-600' },
                      { id: 'videos', icon: Video, label: 'Cat Videos', bg: 'bg-red-100 text-red-600' },
                      { id: 'store', icon: ShoppingBag, label: 'Pet Store', bg: 'bg-pink-100 text-pink-600' },
                    ].map(item => (
                      <button 
                        key={item.id}
                        onClick={() => {
                          if (item.isTab) {
                            setActiveTab(item.id as any);
                          } else {
                            setActiveSubScreen(item.id);
                          }
                        }}
                        className="bg-white hover:bg-rose-50/20 active:scale-95 transition-all p-2.5 rounded-2xl border border-rose-50 shadow-sm flex flex-col items-center justify-center text-center space-y-1.5"
                      >
                        <div className={`p-2 rounded-xl ${item.bg}`}>
                          <item.icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-black tracking-tight text-[#5D4037] truncate w-full">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Feeding Scheduler Summary Widget */}
                <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3 border-b border-rose-50 pb-2">
                    <span className="text-xs font-black text-[#5D4037] flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-amber-500" /> Today's Feeding Plan
                    </span>
                    <button 
                      onClick={() => setActiveSubScreen('feeding')}
                      className="text-[10px] text-rose-400 font-bold hover:underline"
                    >
                      Configure plan &rarr;
                    </button>
                  </div>
                  <div className="space-y-2">
                    {feedings.slice(0, 3).map(f => (
                      <div key={f.scheduleId} className="flex items-center justify-between p-2 rounded-xl text-xs hover:bg-amber-50/10">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">🥣</span>
                          <div>
                            <p className="font-bold text-[#5D4037]">{f.mealType} ({f.time})</p>
                            <span className="text-[9px] text-[#8D6E63]">{f.foodBrand} • {f.quantity}</span>
                          </div>
                        </div>
                        <input 
                          type="checkbox" 
                          onChange={(e) => {
                            if (e.target.checked) triggerNotification(`😋 Logged: ${catProfile?.catName} finished the ${f.foodName}!`);
                          }}
                          className="w-4 h-4 accent-amber-500 rounded-md" 
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Upcoming Reminders Summary Widget */}
                <div className="bg-[#FFF8F3] p-4 rounded-3xl border border-amber-100 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-[#5D4037]">📋 High Priority Reminders</span>
                    <button onClick={() => setActiveSubScreen('reminders')} className="text-[10px] text-orange-500 font-bold">Manage</button>
                  </div>
                  <div className="space-y-1.5">
                    {reminders.filter(r => r.notificationEnabled).slice(0, 3).map(r => (
                      <div key={r.reminderId} className="bg-white px-2.5 py-1.5 rounded-xl border border-amber-100 flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#5D4037] truncate">{r.title}</span>
                        <div className="flex-shrink-0 flex items-center space-x-1.5">
                          <span className="text-[9px] font-bold text-[#8D6E63] bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-100">{r.time} ({r.date.slice(5)})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Weight Log minichart */}
                <div className="bg-gradient-to-r from-blue-500/5 to-cyan-500/5 p-4 rounded-3xl border border-blue-100 shadow-sm flex justify-between items-center bg-white">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold tracking-wider text-blue-500 uppercase">Growth Tracker</span>
                    <h4 className="text-xs font-black text-[#5D4037]">Milo's Current Weight</h4>
                    <span className="text-base font-black text-blue-600 block">{healthUpdates[0]?.weight || '4.8 kg'}</span>
                    <p className="text-[9px] text-[#8D6E63]">Last assessed: {healthUpdates[0]?.date || 'May 24'}</p>
                  </div>
                  <div>
                    <span className="text-4xl">⚖️</span>
                  </div>
                </div>

              </div>
            )}

            {/* --- CORE TAB 2: CAT DIARY --- */}
            {activeTab === 'diary' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-black text-[#5D4037]">Cat Diary logs</h2>
                    <p className="text-xs text-[#8D6E63]">Review mood indexes and health flags</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditingDiary({
                        diaryId: Date.now().toString(),
                        userId: 'user-123',
                        catId: 'sample',
                        date: '2026-05-25',
                        mood: 'playful',
                        activityNotes: '',
                        foodEaten: '',
                        waterNotes: '',
                        poopPeeNotes: '',
                        symptomsNotes: '',
                        mediaUrls: []
                      });
                    }}
                    className="bg-[#FF9494] text-white p-2.5 rounded-2xl shadow border border-rose-200 flex items-center space-x-1 text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" /> <span>Add Log</span>
                  </button>
                </div>

                {/* Diary Add/Edit Form Overlay Box */}
                {editingDiary && (
                  <div className="bg-white p-4 rounded-3xl border-2 border-[#FF9494] space-y-4 shadow-lg text-xs">
                    <h3 className="font-black text-[#5D4037] pb-1 border-b">Create Daily Diary Entry</h3>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Date</label>
                        <input 
                          type="date"
                          value={editingDiary.date || ''}
                          onChange={e => setEditingDiary(p => ({ ...p, date: e.target.value }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Feline Mood</label>
                        <select 
                          value={editingDiary.mood || 'playful'}
                          onChange={e => setEditingDiary(p => ({ ...p, mood: e.target.value as any }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        >
                          <option value="playful">Playful ⚡</option>
                          <option value="sleepy">Sleepy 💤</option>
                          <option value="angry">Grumpy 😾</option>
                          <option value="cuddly">Cuddly 🧸</option>
                          <option value="sick">Sick 🌡️</option>
                          <option value="active">Active 🚀</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">What did {catProfile?.catName} do today?</label>
                      <textarea 
                        rows={2}
                        value={editingDiary.activityNotes || ''}
                        onChange={e => setEditingDiary(p => ({ ...p, activityNotes: e.target.value }))}
                        placeholder="Describe play session, grooming response, nap logs..."
                        className="w-full p-2.5 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Food Consumed</label>
                        <input 
                          type="text"
                          value={editingDiary.foodEaten || ''}
                          onChange={e => setEditingDiary(p => ({ ...p, foodEaten: e.target.value }))}
                          placeholder="e.g. 1 can salmon pate"
                          className="w-full p-2 bg-amber-50/10 border text-[11px] rounded-xl focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Water Intake notes</label>
                        <input 
                          type="text"
                          value={editingDiary.waterNotes || ''}
                          onChange={e => setEditingDiary(p => ({ ...p, waterNotes: e.target.value }))}
                          placeholder="e.g. standard hydration"
                          className="w-full p-2 bg-amber-50/10 border text-[11px] rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Poop / Pee status</label>
                        <input 
                          type="text"
                          value={editingDiary.poopPeeNotes || ''}
                          onChange={e => setEditingDiary(p => ({ ...p, poopPeeNotes: e.target.value }))}
                          placeholder="Normal solid, litter cleared"
                          className="w-full p-2 bg-amber-50/10 border text-[11px] rounded-xl focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase text-[#8D6E63] mb-1">Symptoms (sneezing, vomiting)</label>
                        <input 
                          type="text"
                          value={editingDiary.symptomsNotes || ''}
                          onChange={e => setEditingDiary(p => ({ ...p, symptomsNotes: e.target.value }))}
                          placeholder="No sneezing, eyes bright"
                          className="w-full p-2 bg-amber-50/10 border text-[11px] rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex bg-rose-50 p-2 rounded-2xl items-center justify-between">
                      <span className="font-semibold text-[#8D6E63]">Upload Media to Firebase Storage</span>
                      <button 
                        type="button" 
                        onClick={() => triggerMockPhotoUpload(setEditingDiary as any)}
                        className="bg-white px-2 py-1 text-[9px] font-bold text-[#FF9494] shadow rounded-md flex items-center space-x-1 border"
                      >
                        <Camera className="w-3 h-3" /> <span>Snap & Upload</span>
                      </button>
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setEditingDiary(null)}
                        className="flex-1 py-2 rounded-xl text-gray-500 font-bold border"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => {
                          if (!editingDiary.activityNotes) {
                            alert('Please write down daily notes.');
                            return;
                          }
                          const newDiary: DiaryEntry = {
                            ...(editingDiary as any),
                            createdAt: new Date().toISOString()
                          };
                          setDiaries(prev => [newDiary, ...prev.filter(d => d.diaryId !== newDiary.diaryId)]);
                          setEditingDiary(null);
                          triggerNotification('💌 Diary entry saved to Cloud Firestore!');
                        }}
                        className="flex-1 py-2 bg-[#FF9494] text-white font-black rounded-xl"
                      >
                        Save Entry
                      </button>
                    </div>
                  </div>
                )}

                {/* Calendar highlights simulation */}
                <div className="bg-white p-3 rounded-2xl border border-rose-100 flex justify-between text-center">
                  {['20', '21', '22', '23', '24', '25', '26'].map((d, i) => (
                    <div key={i} className={`p-1.5 rounded-xl text-xs w-9 ${d === '25' ? 'bg-[#FF9494] text-white font-bold' : 'text-gray-400'}`}>
                      <span className="block text-[9px] uppercase font-bold">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                {/* List of Previous Entries */}
                <div className="space-y-3">
                  {diaries.map(entry => (
                    <div key={entry.diaryId} className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm relative space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#5D4037]">{entry.date}</span>
                        <div className="flex items-center space-x-1.5">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-rose-100 text-[#FF9494]">
                            Mood: {entry.mood}
                          </span>
                          <button 
                            onClick={() => {
                              if (window.confirm('Delete this diary logging?')) {
                                setDiaries(prev => prev.filter(d => d.diaryId !== entry.diaryId));
                                triggerNotification('Diary record purged.');
                              }
                            }}
                            className="p-1 hover:text-rose-500 text-gray-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-[#5D4037] leading-relaxed ">{entry.activityNotes}</p>

                      <div className="grid grid-cols-2 gap-2 text-[10px] bg-[#FFF8F3] p-2.5 rounded-xl text-[#8D6E63]">
                        <p>🪵 <span className="font-bold">Meal consumed:</span> {entry.foodEaten || 'All meals'}</p>
                        <p>🥛 <span className="font-bold">Water intake:</span> {entry.waterNotes || 'Sufficient'}</p>
                        <p>🚽 <span className="font-bold">Litter states:</span> {entry.poopPeeNotes || 'Normal'}</p>
                        <p>🩺 <span className="font-bold">Feline symptoms:</span> {entry.symptomsNotes || 'Perfect'}</p>
                      </div>

                      {entry.mediaUrls && entry.mediaUrls.length > 0 && (
                        <div className="flex gap-2">
                          {entry.mediaUrls.map((url, index) => (
                            <img 
                              key={index} 
                              src={url} 
                              alt="Diary Log Attachments" 
                              className="w-14 h-14 object-cover rounded-xl border border-rose-50"
                              referrerPolicy="no-referrer"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- CORE TAB 3: HEALTH CARE & CLINICS --- */}
            {activeTab === 'health' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-black text-[#5D4037]">Health Diagnostics</h2>
                    <p className="text-xs text-[#8D6E63]">Track vaccine, deworming & symptoms</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditingHealthUpdate({
                        healthId: Date.now().toString(),
                        userId: 'user-123',
                        catId: 'sample',
                        date: '2026-05-25',
                        weight: '4.8 kg',
                        appetiteLevel: 'Good',
                        energyLevel: 'Normal',
                        symptoms: '',
                        medicineGiven: '',
                        vetAdvice: '',
                        photoUrl: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
                        notes: ''
                      });
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-2xl shadow border border-blue-500 flex items-center space-x-1 text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" /> <span>Add Health Log</span>
                  </button>
                </div>

                {/* Health update add form */}
                {editingHealthUpdate && (
                  <div className="bg-white p-4 rounded-3xl border-2 border-blue-400 space-y-4 shadow-lg text-xs">
                    <h3 className="font-black text-[#5D4037] pb-1 border-b">Log Periodic Health Update</h3>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Date</label>
                        <input 
                          type="date"
                          value={editingHealthUpdate.date || ''}
                          onChange={e => setEditingHealthUpdate(p => ({ ...p, date: e.target.value }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Weight Value</label>
                        <input 
                          type="text"
                          value={editingHealthUpdate.weight || ''}
                          onChange={e => setEditingHealthUpdate(p => ({ ...p, weight: e.target.value }))}
                          placeholder="e.g. 4.9 kg"
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Appetite Level</label>
                        <select 
                          value={editingHealthUpdate.appetiteLevel || 'Good'}
                          onChange={e => setEditingHealthUpdate(p => ({ ...p, appetiteLevel: e.target.value as any }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        >
                          <option value="Good">Good 🍖</option>
                          <option value="Fair">Fair 🍲</option>
                          <option value="Poor">Poor 📉</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Energy Level</label>
                        <select 
                          value={editingHealthUpdate.energyLevel || 'Normal'}
                          onChange={e => setEditingHealthUpdate(p => ({ ...p, energyLevel: e.target.value as any }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        >
                          <option value="High">High 🚀</option>
                          <option value="Normal">Normal 🎈</option>
                          <option value="Lethargic">Lethargic 🛌</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Active Symptoms / Observations</label>
                      <input 
                        type="text"
                        value={editingHealthUpdate.symptoms || ''}
                        onChange={e => setEditingHealthUpdate(p => ({ ...p, symptoms: e.target.value }))}
                        placeholder="e.g. No active issues, soft fur coat"
                        className="w-full p-2.5 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Medicines Administered</label>
                      <input 
                        type="text"
                        value={editingHealthUpdate.medicineGiven || ''}
                        onChange={e => setEditingHealthUpdate(p => ({ ...p, medicineGiven: e.target.value }))}
                        placeholder="e.g. Interceptor Plus tablet"
                        className="w-full p-2.5 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Veterinary Advice & Instructions</label>
                      <input 
                        type="text"
                        value={editingHealthUpdate.vetAdvice || ''}
                        onChange={e => setEditingHealthUpdate(p => ({ ...p, vetAdvice: e.target.value }))}
                        placeholder="Dental brushing advice etc."
                        className="w-full p-2.5 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="flex bg-blue-50 p-2 rounded-2xl items-center justify-between">
                      <span className="font-semibold text-blue-700">Attach Health snapshot file</span>
                      <button 
                        type="button" 
                        onClick={() => triggerMockPhotoUpload(setEditingHealthUpdate as any)}
                        className="bg-white px-2 py-1 text-[9px] font-bold text-blue-600 shadow rounded-md flex items-center space-x-1 border"
                      >
                        <Camera className="w-3 h-3" /> <span>Snap & Link</span>
                      </button>
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setEditingHealthUpdate(null)}
                        className="flex-1 py-2 rounded-xl text-gray-500 font-bold border"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => {
                          const log: HealthUpdate = {
                            ...(editingHealthUpdate as any),
                            createdAt: new Date().toISOString()
                          };
                          setHealthUpdates(prev => [log, ...prev.filter(l => l.healthId !== log.healthId)]);
                          setEditingHealthUpdate(null);
                          triggerNotification('🩺 Synced health diagnosis card successfully!');
                        }}
                        className="flex-1 py-2 bg-blue-600 text-white font-black rounded-xl"
                      >
                        Save Health log
                      </button>
                    </div>
                  </div>
                )}

                {/* Checklist vaccines */}
                <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-3">
                  <h4 className="text-xs font-black text-[#5D4037]">Immunization Tracker</h4>
                  <div className="space-y-2 text-xs">
                    {[
                      { name: 'Rabies Booster Vaccine', status: catProfile?.vaccinationStatus === 'Fully Vaccinated' ? 'Protected' : 'Pending', date: 'May 05, 2026' },
                      { name: 'Feline Leukemia Virus (FeLV)', status: catProfile?.vaccinationStatus === 'Fully Vaccinated' ? 'Protected' : 'Pending', date: 'May 05, 2026' },
                      { name: 'Deworming (Liquid Oral Interceptor)', status: catProfile?.dewormingStatus === 'Up to Date' ? 'Cleared' : 'Due', date: 'May 24, 2026' }
                    ].map((item, p_idx) => (
                      <div key={p_idx} className="flex justify-between items-center bg-amber-50/10 p-2 rounded-xl">
                        <div>
                          <p className="font-bold text-[#5D4037]">{item.name}</p>
                          <span className="text-[9px] text-[#8D6E63]">Last action: {item.date}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${item.status === 'Protected' || item.status === 'Cleared' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Emergency Card Warning Signs */}
                <div className="bg-rose-900 text-rose-50 p-4 rounded-3xl border border-rose-950 shadow-md space-y-2 relative overflow-hidden">
                  <div className="absolute right-2 -bottom-4 text-6xl opacity-10">🚨</div>
                  <h4 className="text-xs font-black flex items-center text-amber-300">
                    <AlertTriangle className="w-4 h-4 mr-1" /> EMERGENCY WARNING SIGNS
                  </h4>
                  <p className="text-[10px] text-rose-100 leading-relaxed">
                    Take your cat to the emergency hospital immediately if you observe: heavy mouth breathing/panting, continuous vomiting, absolute refusal to drink water for 24 hours, or general severe imbalance.
                  </p>
                  <p className="text-[9px] text-amber-200 font-bold">Nearest vet clinic contact: {catProfile?.vetContact || '+1 (555) 345-6789'}</p>
                </div>

                {/* Health logs cards */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-[#5D4037]">Health Update Archives</h4>
                  {healthUpdates.map(log => (
                    <div key={log.healthId} className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-blue-600">Weight: {log.weight}</span>
                        <span className="text-gray-400">{log.date}</span>
                      </div>
                      <div className="text-xs text-[#5D4037] space-y-1">
                        <p><span className="font-bold">Appetite:</span> {log.appetiteLevel} • <span className="font-bold">Active Energy:</span> {log.energyLevel}</p>
                        <p className="text-gray-600"><span className="font-bold">Symptoms:</span> {log.symptoms || 'None'}</p>
                        <p className="text-gray-600"><span className="font-bold">Meds:</span> {log.medicineGiven || 'None'}</p>
                        <p className="bg-[#FFF8F3] p-2 rounded-xl text-[10px] text-[#8D6E63]"><span className="font-black">Vet Advice:</span> {log.vetAdvice || 'General care'}</p>
                      </div>
                      {log.photoUrl && (
                        <img 
                          src={log.photoUrl} 
                          alt="Health check file" 
                          className="w-16 h-16 object-cover rounded-xl mt-1 border"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- CORE TAB 4: CAT EXPENSES --- */}
            {activeTab === 'expenses' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-black text-[#5D4037]">Cat Expenses</h2>
                    <p className="text-xs text-[#8D6E63]">Category budget summary tracker</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditingExpense({
                        expenseId: Date.now().toString(),
                        userId: 'user-123',
                        catId: 'sample',
                        title: '',
                        category: 'Food',
                        amount: 0,
                        date: '2026-05-25',
                        notes: '',
                        billPhotoUrl: ''
                      });
                    }}
                    className="bg-emerald-600 text-white p-2.5 rounded-2xl shadow border border-emerald-500 flex items-center space-x-1 text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" /> <span>Add Expense</span>
                  </button>
                </div>

                {/* Expense Add/Edit Overlay Container */}
                {editingExpense && (
                  <div className="bg-white p-4 rounded-3xl border-2 border-emerald-400 space-y-4 shadow-lg text-xs">
                    <h3 className="font-black text-[#5D4037] pb-1 border-b">Record Cat Care Cost</h3>
                    
                    <div>
                      <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Expense Title</label>
                      <input 
                        type="text"
                        value={editingExpense.title || ''}
                        onChange={e => setEditingExpense(p => ({ ...p, title: e.target.value }))}
                        placeholder="e.g. 5kg Whiskas salmon treat pack"
                        className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Cost Amount ($)</label>
                        <input 
                          type="number"
                          value={editingExpense.amount || ''}
                          onChange={e => setEditingExpense(p => ({ ...p, amount: Number(e.target.value) }))}
                          placeholder="e.g. 29.99"
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Category</label>
                        <select 
                          value={editingExpense.category || 'Food'}
                          onChange={e => setEditingExpense(p => ({ ...p, category: e.target.value as any }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        >
                          <option value="Food">Food 🐟</option>
                          <option value="Vet">Vet 🩺</option>
                          <option value="Medicine">Medicine 💊</option>
                          <option value="Grooming">Grooming 🛁</option>
                          <option value="Toys">Toys 🧶</option>
                          <option value="Litter">Litter 🚽</option>
                          <option value="Accessories">Accessories 🕶️</option>
                          <option value="Other">Other 📦</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Date</label>
                        <input 
                          type="date"
                          value={editingExpense.date || '2026-05-25'}
                          onChange={e => setEditingExpense(p => ({ ...p, date: e.target.value }))}
                          className="w-full p-2 bg-amber-50/10 border text-xs rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-[#8D6E63] mb-1">Purchase Notes</label>
                        <input 
                          type="text"
                          value={editingExpense.notes || ''}
                          onChange={e => setEditingExpense(p => ({ ...p, notes: e.target.value }))}
                          placeholder="Store address, promo etc."
                          className="w-full p-2 bg-amber-50/10 border text-[11px] rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex bg-emerald-50 p-2 rounded-2xl items-center justify-between">
                      <span className="font-semibold text-emerald-700">Scan Bill / Upload Invoice Receipt</span>
                      <button 
                        type="button" 
                        onClick={() => triggerBillPhotoUpload(setEditingExpense as any)}
                        className="bg-white px-2 py-1 text-[9px] font-bold text-emerald-600 shadow rounded-md flex items-center space-x-1 border"
                      >
                        <Camera className="w-3 h-3" /> <span>Pick Bill</span>
                      </button>
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setEditingExpense(null)}
                        className="flex-1 py-2 rounded-xl text-gray-500 font-bold border"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => {
                          if (!editingExpense.title || !editingExpense.amount) {
                            alert('Enter purchase title and cost amount.');
                            return;
                          }
                          const purchase: Expense = {
                            ...(editingExpense as any),
                            createdAt: new Date().toISOString()
                          };
                          setExpenses(prev => [purchase, ...prev.filter(x => x.expenseId !== purchase.expenseId)]);
                          setEditingExpense(null);
                          triggerNotification('💰 Cost recorded into Firestore expense cluster');
                        }}
                        className="flex-1 py-2 bg-emerald-600 text-white font-black rounded-xl"
                      >
                        Log Expense
                      </button>
                    </div>
                  </div>
                )}

                {/* Monthly & Yearly totals indicator */}
                <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-4 rounded-3xl border border-emerald-100 shadow-sm flex justify-around text-center">
                  <div>
                    <span className="text-[10px] text-emerald-700 font-bold">This Month ({currentMonthStr})</span>
                    <h3 className="text-xl font-black text-emerald-600">${expenseSummary.monthlyTotal.toFixed(2)}</h3>
                  </div>
                  <div className="w-px bg-emerald-200"></div>
                  <div>
                    <span className="text-[10px] text-[#5D4037] font-bold">Year 2026 Total</span>
                    <h3 className="text-xl font-black text-[#5D4037]">${expenseSummary.yearlyTotal.toFixed(2)}</h3>
                  </div>
                </div>

                {/* Category-wise summary list */}
                <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-2">
                  <h4 className="text-xs font-black text-[#5D4037]">Category Distribution</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {Object.entries(expenseSummary.categoryTotals).map(([cat, val]) => (
                      <div key={cat} className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                        <span className="font-semibold text-gray-500 text-[11px]">{cat}</span>
                        <span className="font-extrabold text-[#5D4037]">${val.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent expenses list */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-black text-[#5D4037]">Expense Statements</h4>
                  {expenses.map(e => (
                    <div key={e.expenseId} className="bg-white border hover:bg-rose-50/5 border-rose-50 shadow-sm p-3.5 rounded-2xl flex justify-between items-start text-xs">
                      <div className="space-y-1 max-w-[70%]">
                        <div className="flex items-center space-x-1.5">
                          <span className="text-[9px] font-black uppercase bg-emerald-50 border border-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-md">{e.category}</span>
                          <span className="text-[9px] text-[#8D6E63]">{e.date}</span>
                        </div>
                        <h5 className="font-black text-[#5D4037] truncate">{e.title}</h5>
                        {e.notes && <p className="text-[10px] text-gray-400 no-scrollbar truncate italic">"{e.notes}"</p>}
                        {e.billPhotoUrl && (
                          <div className="text-[9px] font-bold text-[#FF9494] flex items-center">
                            <span>🧾 Bill attachment synchronized</span>
                          </div>
                        )}
                      </div>
                      <div className="text-right flex flex-col items-end space-y-1">
                        <span className="font-black text-emerald-600 text-sm">${(e.amount || 0).toFixed(2)}</span>
                        <button 
                          onClick={() => {
                            if (window.confirm('Erase this purchase item?')) {
                              setExpenses(prev => prev.filter(x => x.expenseId !== e.expenseId));
                              triggerNotification('Expense ledger updated.');
                            }
                          }}
                          className="p-1 text-gray-300 hover:text-rose-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- CORE TAB 5: CAT PROFILE SETUP & CLINICAL BIO --- */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-[#FFEBEB] to-amber-50 p-5 rounded-3xl border border-rose-100 text-center space-y-3 relative">
                  <div className="relative inline-block mx-auto">
                    <img 
                      src={catProfile?.photoUrl || DEFAULT_CAT.photoUrl} 
                      alt="Cat Profile Big" 
                      className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1 right-1 bg-amber-400 p-1.5 rounded-full text-white border-2 border-white text-xs">⭐</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-[#5D4037]">{catProfile?.catName || 'Milo'}</h2>
                    <p className="text-xs text-rose-500 font-bold">{catProfile?.breed || 'Orange Tabby'} • {catProfile?.gender || 'Male'}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Primary Parent: {currentUser?.ownerName || 'Sriteja'}</p>
                  </div>
                </div>

                {/* Profile data grid */}
                <div className="bg-white p-4 rounded-3xl border border-rose-50 shadow-sm space-y-3 text-xs">
                  <h3 className="font-extrabold text-[#5D4037] border-b pb-1">Primary Feline Metrics</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between py-1 border-b border-gray-50">
                      <span className="text-gray-400">Date of Birth (DOB)</span>
                      <span className="font-bold text-[#5D4037]">{catProfile?.birthday || 'March 15, 2024'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                      <span className="text-gray-400">Favorite Food Recipe</span>
                      <span className="font-bold text-[#5D4037] truncate max-w-[60%]">{catProfile?.favoriteFood || 'Salmon and Shrimp soup'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                      <span className="text-gray-400">Known Allergies</span>
                      <span className="font-bold text-rose-500 truncate max-w-[60%]">{catProfile?.foodAllergies || 'Grains'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-50">
                      <span className="text-gray-400">Vet Doctor Name</span>
                      <span className="font-bold text-blue-600">{catProfile?.vetName || 'Dr. Williams'}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-400">Vet Contact Number</span>
                      <span className="font-bold text-blue-600">{catProfile?.vetContact || '+13456789'}</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Device actions */}
                <div className="space-y-2.5">
                  <button 
                    onClick={() => setCurrentScreen('cat_setup')}
                    className="w-full bg-white hover:bg-rose-50/20 py-3 rounded-2xl text-xs font-bold text-[#5D4037] border border-rose-100 flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Edit className="w-4 h-4 text-[#FF9494]" /> <span>Adjust/Edit Cat Profile Details</span>
                  </button>
                  <button 
                    onClick={() => setActiveSubScreen('settings')}
                    className="w-full bg-white hover:bg-purple-50/20 py-3 rounded-2xl text-xs font-bold text-purple-600 border border-purple-100 flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Settings className="w-4 h-4 text-purple-400" /> <span>Settings & Notifications</span>
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full bg-rose-50 hover:bg-rose-100 py-3 rounded-2xl text-xs font-extrabold text-[#FF9494] flex items-center justify-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" /> <span>Disconnect Session (Logout)</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 1: DETAILED FEEDING SCHEDULES */}
        {activeSubScreen === 'feeding' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-black text-[#5D4037]">Feline Feeding Plan</h2>
                <p className="text-[11px] text-[#8D6E63]">Create, adjust, and log meals</p>
              </div>
              <button 
                onClick={() => {
                  setEditingFeeding({
                    scheduleId: Date.now().toString(),
                    userId: 'user-123',
                    catId: 'sample',
                    mealType: 'Morning',
                    foodName: '',
                    quantity: '',
                    foodBrand: '',
                    time: '08:00',
                    notes: '',
                    reminderEnabled: true
                  });
                }}
                className="bg-amber-500 text-white px-2.5 py-1.5 rounded-xl font-bold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" /> <span>Add Meal</span>
              </button>
            </div>

            {/* Meal adjustment box */}
            {editingFeeding && (
              <div className="bg-white p-4 border-2 border-amber-400 rounded-2xl space-y-3 shadow-md">
                <h4 className="font-bold text-[#5D4037]">Setup Feeding Rule</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-gray-400">Meal Bracket</label>
                    <select 
                      value={editingFeeding.mealType || 'Morning'}
                      onChange={e => setEditingFeeding(p => ({ ...p, mealType: e.target.value as any }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl font-bold"
                    >
                      <option value="Morning">Morning 🌅</option>
                      <option value="Afternoon">Afternoon ☀️</option>
                      <option value="Night">Night 🌙</option>
                      <option value="Treats">Treats 🍭</option>
                      <option value="Water">Water refresh 💧</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-gray-400">Meal Time</label>
                    <input 
                      type="time"
                      value={editingFeeding.time || ''}
                      onChange={e => setEditingFeeding(p => ({ ...p, time: e.target.value }))}
                      className="w-full p-1.5 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-gray-400">Recipie/Recipe Name</label>
                    <input 
                      type="text"
                      placeholder="e.g. Tuna Jelly soup"
                      value={editingFeeding.foodName || ''}
                      onChange={e => setEditingFeeding(p => ({ ...p, foodName: e.target.value }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-gray-400">Food Brand</label>
                    <input 
                      type="text"
                      placeholder="e.g. Royal Canin"
                      value={editingFeeding.foodBrand || ''}
                      onChange={e => setEditingFeeding(p => ({ ...p, foodBrand: e.target.value }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-gray-400">Quantity Portion</label>
                    <input 
                      type="text"
                      placeholder="e.g. 60g"
                      value={editingFeeding.quantity || ''}
                      onChange={e => setEditingFeeding(p => ({ ...p, quantity: e.target.value }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                  <div className="flex items-center space-x-1 pt-4">
                    <input 
                      type="checkbox"
                      checked={editingFeeding.reminderEnabled || false}
                      onChange={e => setEditingFeeding(p => ({ ...p, reminderEnabled: e.target.checked }))}
                      className="accent-amber-500 w-4 h-4 rounded"
                    />
                    <label className="text-[10px] font-bold text-[#8D6E63]">Enable alarm</label>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold text-gray-400">Instruction/Notes</label>
                  <input 
                    type="text"
                    placeholder="Wipe bowl clean, serve cool..."
                    value={editingFeeding.notes || ''}
                    onChange={e => setEditingFeeding(p => ({ ...p, notes: e.target.value }))}
                    className="w-full p-2 bg-amber-50/10 border rounded-xl text-xs"
                  />
                </div>

                <div className="flex space-x-1.5 pt-2">
                  <button 
                    onClick={() => setEditingFeeding(null)}
                    className="flex-1 py-1.5 rounded-xl border font-bold text-gray-500 text-xs"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      if (!editingFeeding.foodName) {
                        alert('Please fill recipes.');
                        return;
                      }
                      const activeItem: FeedingSchedule = {
                        ...(editingFeeding as any)
                      };
                      setFeedings(prev => [...prev.filter(f => f.scheduleId !== activeItem.scheduleId), activeItem]);
                      setEditingFeeding(null);
                      triggerNotification('🥣 Meal rule successfully stored in Firestore!');
                    }}
                    className="flex-1 py-1.5 bg-amber-500 text-white font-black rounded-xl text-xs"
                  >
                    Save Meal
                  </button>
                </div>
              </div>
            )}

            {/* List meals rules */}
            <div className="space-y-3">
              {feedings.map(rule => (
                <div key={rule.scheduleId} className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm relative space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#5D4037] flex items-center">
                      ⏱️ {rule.mealType} Meal ({rule.time})
                    </span>
                    <div className="flex space-x-1">
                      <button 
                        onClick={() => setEditingFeeding(rule)}
                        className="text-gray-400 hover:text-amber-500 p-1"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('Delete this meal recipe?')) {
                            setFeedings(prev => prev.filter(f => f.scheduleId !== rule.scheduleId));
                            triggerNotification('Meal deleted.');
                          }
                        }}
                        className="text-gray-300 hover:text-rose-500 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 bg-amber-50/20 rounded-xl space-y-1">
                    <p className="font-black text-[#5D4037]">{rule.foodBrand || 'Generic'} - {rule.foodName}</p>
                    <p className="text-gray-500">Portion target: <span className="font-bold text-[#5D4037]">{rule.quantity || 'Ad-libitum'}</span></p>
                    {rule.notes && <p className="text-[10px] text-gray-400 italic">"Instructions: {rule.notes}"</p>}
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-gray-400">Push notification state</span>
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[9px] ${rule.reminderEnabled ? 'bg-amber-50 text-amber-600' : 'bg-gray-50 text-gray-400'}`}>
                      {rule.reminderEnabled ? 'Active Alarm' : 'Disabled'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 2: DETAILED REMINDERS SCHEDULER */}
        {activeSubScreen === 'reminders' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-black text-[#5D4037]">Reminders & Tasks</h2>
                <p className="text-[11px] text-[#8D6E63]">Create notification routines</p>
              </div>
              <button 
                onClick={() => {
                  setEditingReminder({
                    reminderId: Date.now().toString(),
                    userId: 'user-123',
                    catId: 'sample',
                    title: '',
                    category: 'Feeding',
                    date: '2026-05-26',
                    time: '09:00',
                    repeatOption: 'Daily',
                    notificationEnabled: true
                  });
                }}
                className="bg-purple-600 text-white px-2.5 py-1.5 rounded-xl font-bold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" /> <span>Add Alarm</span>
              </button>
            </div>

            {/* Editing Reminder overlay box */}
            {editingReminder && (
              <div className="bg-white p-4 border-2 border-purple-400 rounded-2xl space-y-3 shadow-md">
                <h4 className="font-bold text-[#5D4037]">Config Reminder Trigger</h4>
                
                <div>
                  <label className="block text-[9px] uppercase font-black text-gray-400">Task Title</label>
                  <input 
                    type="text"
                    placeholder="e.g. Cleansing litter tray & spraying mist"
                    value={editingReminder.title || ''}
                    onChange={e => setEditingReminder(p => ({ ...p, title: e.target.value }))}
                    className="w-full p-2 bg-amber-50/10 border rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-black text-gray-400">Category</label>
                    <select 
                      value={editingReminder.category || 'Feeding'}
                      onChange={e => setEditingReminder(p => ({ ...p, category: e.target.value as any }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl"
                    >
                      <option value="Feeding">Feeding 🥣</option>
                      <option value="Water Change">Water Change 💧</option>
                      <option value="Litter Cleaning">Litter Cleaning 🚽</option>
                      <option value="Grooming">Grooming 🛁</option>
                      <option value="Vet Visit">Vet Visit 🩺</option>
                      <option value="Vaccination">Vaccination 💉</option>
                      <option value="Deworming">Deworming 💊</option>
                      <option value="Flea/Tick Check">Flea/Tick Check 🐜</option>
                      <option value="Medicine">Medicine 🩺</option>
                      <option value="Birthday">Birthday 🎂</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-black text-gray-400">Repeat Routine</label>
                    <select 
                      value={editingReminder.repeatOption || 'Daily'}
                      onChange={e => setEditingReminder(p => ({ ...p, repeatOption: e.target.value as any }))}
                      className="w-full p-2 bg-amber-50/10 border rounded-xl"
                    >
                      <option value="None">None (Once) ⏱️</option>
                      <option value="Daily">Daily 🔁</option>
                      <option value="Weekly">Weekly 📅</option>
                      <option value="Monthly">Monthly 🗓️</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] uppercase font-black text-gray-400">Target Date</label>
                    <input 
                      type="date"
                      value={editingReminder.date || '2026-05-26'}
                      onChange={e => setEditingReminder(p => ({ ...p, date: e.target.value }))}
                      className="w-full p-1.5 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-black text-gray-400">Target Time</label>
                    <input 
                      type="time"
                      value={editingReminder.time || ''}
                      onChange={e => setEditingReminder(p => ({ ...p, time: e.target.value }))}
                      className="w-full p-1.5 bg-amber-50/10 border rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-1 pt-2">
                  <input 
                    type="checkbox"
                    checked={editingReminder.notificationEnabled || false}
                    onChange={e => setEditingReminder(p => ({ ...p, notificationEnabled: e.target.checked }))}
                    className="accent-purple-500 w-4 h-4"
                  />
                  <label className="text-xs font-bold text-gray-500">Enable instant pop alarm notification</label>
                </div>

                <div className="flex space-x-1.5 pt-2">
                  <button 
                    onClick={() => setEditingReminder(null)}
                    className="flex-1 py-1.5 rounded-xl border text-gray-500 font-bold"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      if (!editingReminder.title) {
                        alert('Specify title.');
                        return;
                      }
                      const activeItem: CatReminder = {
                        ...(editingReminder as any),
                        createdAt: new Date().toISOString()
                      };
                      setReminders(prev => [...prev.filter(r => r.reminderId !== activeItem.reminderId), activeItem]);
                      setEditingReminder(null);
                      triggerNotification('🔔 Active local alarm mapped within Firestore schedules collection');
                    }}
                    className="flex-1 py-1.5 bg-purple-600 text-white font-black rounded-xl"
                  >
                    Save Alarm
                  </button>
                </div>
              </div>
            )}

            {/* Reminders List */}
            <div className="space-y-3">
              {reminders.map(rem => (
                <div key={rem.reminderId} className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs text-[#5D4037] truncate max-w-[70%]">🔔 {rem.title}</span>
                    <div className="flex space-x-1">
                      <button onClick={() => setEditingReminder(rem)} className="text-gray-400 hover:text-purple-600 p-0.5"><Edit className="w-3.5 h-3.5" /></button>
                      <button 
                        onClick={() => {
                          if (window.confirm('Delete reminder?')) {
                            setReminders(prev => prev.filter(r => r.reminderId !== rem.reminderId));
                            triggerNotification('Reminder cancelled.');
                          }
                        }}
                        className="text-gray-300 hover:text-rose-500 p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] bg-purple-50/30 p-2.5 rounded-xl">
                    <p><span className="font-bold text-gray-400">Class:</span> {rem.category}</p>
                    <p><span className="font-bold text-gray-400">Repeat:</span> {rem.repeatOption}</p>
                    <p><span className="font-bold text-gray-400">Target Date:</span> {rem.date}</p>
                    <p><span className="font-bold text-gray-400">Time:</span> {rem.time}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] pt-1">
                    <span className="text-gray-400 font-medium">Notification simulated badge</span>
                    <button 
                      onClick={() => {
                        const modified = reminders.map(r => r.reminderId === rem.reminderId ? ({ ...r, notificationEnabled: !r.notificationEnabled }) : r);
                        setReminders(modified);
                        triggerNotification(`Trigger toggled for "${rem.title}"`);
                      }}
                      className={`px-2 py-0.5 rounded-md font-bold text-[9px] ${rem.notificationEnabled ? 'bg-purple-50 text-purple-600 border border-purple-100' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}
                    >
                      {rem.notificationEnabled ? 'Notification Enabled' : 'Disabled'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 3: CAT BREED FACTS & KNOWLEDGE DESK */}
        {activeSubScreen === 'facts' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div>
              <h2 className="text-base font-black text-[#5D4037]">Cat Breed Facts & Care Guide</h2>
              <p className="text-[11px] text-[#8D6E63]">Identify genetic traits and common issues</p>
            </div>

            <div className="space-y-4">
              {BREED_FACTS.map(breed => (
                <div key={breed.id} className="bg-white rounded-3xl border border-rose-100 overflow-hidden shadow-sm">
                  <img 
                    src={breed.coverImage} 
                    alt={breed.name} 
                    className="w-full h-32 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-4 space-y-3">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xl">{breed.emoji}</span>
                      <h3 className="font-black text-sm text-[#5D4037]">{breed.name} Profile</h3>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 bg-amber-50/20 rounded-2xl">
                        <span className="font-bold text-[#8D6E63] block text-[9px] uppercase">⚡ Temperament & Personality</span>
                        <p className="text-[#5D4037] mt-0.5 text-[11px] leading-relaxed">{breed.personality}</p>
                      </div>
                      <div className="p-2.5 bg-rose-50/20 rounded-2xl">
                        <span className="font-bold text-rose-500 block text-[9px] uppercase">🛁 Coat Care & Grooming Needs</span>
                        <p className="text-[#5D4037] mt-0.5 text-[11px] leading-relaxed">{breed.grooming}</p>
                      </div>
                      <div className="p-2.5 bg-blue-50/20 rounded-2xl">
                        <span className="font-bold text-blue-500 block text-[9px] uppercase">🧬 Common Health Risks</span>
                        <p className="text-rose-700 mt-0.5 text-[11px] leading-relaxed font-semibold">{breed.commonIssues}</p>
                      </div>
                      <div className="p-2.5 bg-emerald-50/20 rounded-2xl font-semibold">
                        <span className="font-bold text-emerald-600 block text-[9px] uppercase">💡 Veterinary Care Tips</span>
                        <p className="text-[#5D4037] mt-0.5 text-[11px] leading-relaxed">{breed.careTips}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 4: CAT CARE YOUTUBE CHANNELS & VIDEOS */}
        {activeSubScreen === 'videos' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div>
              <h2 className="text-base font-black text-[#5D4037]">Educative Cat Videos Desk</h2>
              <p className="text-[11px] text-[#8D6E63]">Play, learn, and practice training tutorials</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {CAT_VIDEOS.map(vid => (
                <div key={vid.id} className="bg-white border border-rose-100 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="relative">
                    <img 
                      src={vid.thumbnailUrl} 
                      alt="Thumbnail" 
                      className="w-full h-24 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                      <button 
                        onClick={() => triggerNotification(`🎬 Simulation play channel: Jackson Galaxy training loop launched.`)}
                        className="bg-[#FF9494] hover:bg-rose-500 text-white p-2.5 rounded-full shadow-lg"
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </button>
                    </div>
                    <span className="absolute bottom-1 right-1.5 font-mono text-[9px] text-white bg-black/75 px-1 rounded-sm">{vid.duration}</span>
                  </div>

                  <div className="p-2.5 space-y-1">
                    <span className="text-[8px] font-black tracking-widest text-[#FF9494] uppercase">{vid.category}</span>
                    <h4 className="font-extrabold text-[10px] text-[#5D4037] leading-tight line-clamp-2">{vid.title}</h4>
                    <p className="text-[9px] text-gray-400 font-bold ">{vid.creator}</p>
                  </div>
                  
                  <div className="p-2 border-t border-dashed border-rose-50">
                    <button 
                      onClick={() => window.open(vid.videoUrl, '_blank')}
                      className="w-full bg-rose-50 text-[9px] text-rose-500 font-black py-1 rounded-lg flex items-center justify-center space-x-1"
                    >
                      <ExternalLink className="w-3 h-3" /> <span>Visit YouTube</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 5: PET FOOD/PRODUCTS STORE & SPONSORS */}
        {activeSubScreen === 'store' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div>
              <h2 className="text-base font-black text-[#5D4037]">MeowMate Affiliate Store</h2>
              <p className="text-[11px] text-[#8D6E63]">Sponsored essential products for cat parents</p>
            </div>

            {/* Simulated Banner Sponsor Advertisement */}
            <div className="bg-gradient-to-r from-purple-800 to-rose-700 text-white p-4 rounded-3xl shadow-sm relative overflow-hidden flex transform hover:scale-[1.01] transition-transform">
              <div className="space-y-1 z-10 max-w-[65%]">
                <span className="bg-amber-400 text-purple-950 font-black text-[7px] px-1.5 py-0.5 rounded-full uppercase tracking-widest block w-max">Promo Ad</span>
                <h4 className="font-black text-xs leading-snug">Get 35% discount with PurrMax subscription</h4>
                <p className="text-[9px] text-purple-100">Click to claim sponsored affiliate code</p>
                <button 
                  onClick={() => triggerNotification('🎟️ Coupon code MEOW35 successfully applied in details browser.')}
                  className="bg-amber-400 text-purple-950 text-[9px] font-black px-2.5 py-1 rounded-lg"
                >
                  Retrieve Code
                </button>
              </div>
              <div className="absolute right-0 bottom-0 text-7xl opacity-10 pointer-events-none">🐱</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {STORE_PRODUCTS.map(prod => (
                <div key={prod.id} className="bg-white border rounded-3xl p-3.5 space-y-2 shadow-sm border-rose-50 flex flex-col justify-between">
                  <div>
                    <img 
                      src={prod.imageUrl} 
                      alt="Product" 
                      className="w-16 h-16 mx-auto object-cover rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1 mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] uppercase font-black tracking-widest text-[#FF9494]">{prod.category}</span>
                        {prod.isSponsored && (
                          <span className="text-[7px] bg-[#FFEBEB] text-[#FF9494] px-1 rounded-sm font-black border border-rose-100">SPONSORED</span>
                        )}
                      </div>
                      <h4 className="font-extrabold text-[10px] text-[#5D4037] leading-tight line-clamp-2">{prod.name}</h4>
                      <p className="text-[9px] text-gray-400 font-bold">Seller: {prod.sellerName}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-dashed border-rose-50">
                    <div className="flex justify-between items-center">
                      <span className="font-black text-[#5D4037] text-xs">{prod.price}</span>
                      <span className="text-[9px] text-amber-500 font-bold">★ {prod.rating}</span>
                    </div>
                    <button 
                      onClick={() => triggerNotification(`🛒 Navigating to affiliate store partner: Amazon catalog link.`)}
                      className="w-full bg-[#FF9494] text-white font-bold py-1 rounded-lg text-[9px]"
                    >
                      Buy Affiliate link
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB SCENE 6: SETTINGS & ADJUSTMENTS */}
        {activeSubScreen === 'settings' && (
          <div className="p-4 space-y-4 text-xs">
            <button 
              onClick={() => setActiveSubScreen(null)}
              className="text-[#8D6E63] font-bold flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" /> <span>Back Dashboard</span>
            </button>

            <div>
              <h2 className="text-base font-black text-[#5D4037]">MeowMate App Settings</h2>
              <p className="text-[11px] text-[#8D6E63]">Configure alerts and service endpoints</p>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-4">
              <h3 className="font-bold text-[#5D4037] border-b pb-1">Mobile Push Notifications</h3>
              
              <div className="space-y-3">
                {[
                  { title: 'Feeding Reminders Action Sound', desc: 'Alert chime when food schedules arrive' },
                  { title: 'Water fountain change notice', desc: 'Warns every 48 hours for fresh water' },
                  { title: 'Litter Tray Clean reminder', desc: 'Triggers morning and evening reminders' },
                  { title: 'Vet Vaccinations Calendar Sync', desc: 'Add appointments directly to phone OS calendar' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-start text-xs">
                    <div className="max-w-[75%]">
                      <p className="font-extrabold text-[#5D4037]">{item.title}</p>
                      <span className="text-[9px] text-gray-400 leading-tight block">{item.desc}</span>
                    </div>
                    <input 
                      type="checkbox" 
                      defaultChecked 
                      onChange={() => triggerNotification('⚙️ Updated device notifications rules')}
                      className="accent-rose-500 w-4 h-4 mt-0.5" 
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-rose-100 shadow-sm space-y-2">
              <h3 className="font-bold text-rose-500">Database & Account</h3>
              <p className="text-[10px] text-[#8D6E63] leading-relaxed">
                Clear all simulated state memory or hard reset to revert coordinates back to the custom preset orange tabby (Milo).
              </p>
              
              <div className="pt-2 flex gap-2">
                <button 
                  onClick={() => {
                    if (window.confirm('Reset app data memory? All changes will turn back to Milo defaults.')) {
                      localStorage.clear();
                      setCatProfile(DEFAULT_CAT);
                      setFeedings(DEFAULT_FEEDINGS);
                      setDiaries(DEFAULT_DIARY);
                      setHealthUpdates([DEFAULT_HEALTH_STATUS]);
                      setExpenses(DEFAULT_EXPENSES);
                      setReminders(DEFAULT_REMINDERS);
                      triggerNotification('🔄 Clean slate restored successfully!');
                    }
                  }}
                  className="bg-amber-100 hover:bg-amber-200 text-[#5D4037] py-2 px-3 rounded-xl font-bold font-mono text-[9px]"
                >
                  Hard Reset Memory
                </button>
                <button 
                  onClick={handleDeleteAccount}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 py-2 px-3 rounded-xl font-bold flex items-center space-x-1 font-mono text-[9px]"
                >
                  <Trash2 className="w-3.5 h-3.5" /> <span>Delete Account</span>
                </button>
              </div>
            </div>

            <div className="text-center text-[10px] text-gray-300">
              MeowMate Client Engine v1.0.0
            </div>
          </div>
        )}

      </div>

      {/* --- Phone Lower Navigation Toolbar (Fixed tabs when logged in) --- */}
      {currentScreen === 'dashboard' && (
        <div className="absolute bottom-0 inset-x-0 h-20 bg-white/90 backdrop-blur-md border-t border-rose-100 flex items-center justify-around px-2 pb-3.5 z-40">
          {[
            { id: 'home', icon: Cat, label: 'Lobby' },
            { id: 'diary', icon: ClipboardList, label: 'Diary' },
            { id: 'health', icon: Shield, label: 'Clinic' },
            { id: 'expenses', icon: DollarSign, label: 'Wallet' },
            { id: 'profile', icon: UserIcon, label: 'Profile' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setActiveSubScreen(null); // Clear active sub-view to go straight home / main screen
              }}
              className={`flex-1 flex flex-col items-center justify-center space-y-1 py-1.5 transition-colors ${activeTab === tab.id && !activeSubScreen ? 'text-[#FF9494] font-bold' : 'text-[#8D6E63]'}`}
            >
              <tab.icon className={`w-5 fill-current ${activeTab === tab.id && !activeSubScreen ? 'text-[#FF9494] scale-110' : 'text-gray-300'}`} />
              <span className="text-[10px] tracking-tight">{tab.label}</span>
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
