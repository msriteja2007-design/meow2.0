export interface FlutterFile {
  path: string;
  name: string;
  language: 'dart' | 'yaml' | 'json' | 'markdown';
  content: string;
}

export const FLUTTER_CODEBASE: FlutterFile[] = [
  {
    path: 'pubspec.yaml',
    name: 'pubspec.yaml',
    language: 'yaml',
    content: `name: meowmate
description: Your cat's daily care companion mobile application.

version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # Firebase Core and Integration Packages
  firebase_core: ^2.15.0
  firebase_auth: ^4.7.0
  cloud_firestore: ^4.8.0
  firebase_storage: ^11.2.0

  # State Management & Local Storage
  provider: ^6.0.5
  shared_preferences: ^2.2.0

  # System Utilities
  camera: ^0.10.5
  image_picker: ^1.0.1
  flutter_local_notifications: ^15.1.0+1
  intl: ^0.18.1
  uuid: ^3.0.7

  # UI and Design Elements
  google_fonts: ^5.1.0
  cupertino_icons: ^1.0.5
  font_awesome_flutter: ^10.4.0
  flutter_spinkit: ^5.2.0
  table_calendar: ^3.0.9

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^2.0.1

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/icons/
`
  },
  {
    path: 'firestore.rules',
    name: 'firestore.rules',
    language: 'json',
    content: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    // Users Collection rules
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }

    // Cats Collection rules
    match /cats/{catId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Feeding Schedules Collection
    match /feedingSchedules/{scheduleId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Diary Entries Collection
    match /diaryEntries/{diaryId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Health Updates Collection
    match /healthUpdates/{healthId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Expenses Collection
    match /expenses/{expenseId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }

    // Reminders Collection
    match /reminders/{reminderId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }
  }
}`
  },
  {
    path: 'lib/main.dart',
    name: 'main.dart',
    language: 'dart',
    content: `import 'package:flutter/material';
import 'package:firebase_core/firebase_core.dart';
import 'package:provider/provider.dart';
import 'package:google_fonts/google_fonts.dart';

// Import Screens & Services
import 'services/auth_service.dart';
import 'services/notification_service.dart';
import 'screens/welcome_screen.dart';
import 'screens/dashboard_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize Firebase using platform-specific config options
  await Firebase.initializeApp();
  
  // Initialize Local & Push Reminders
  await NotificationService.init();

  runApp(const MeowMateApp());
}

class MeowMateApp extends StatelessWidget {
  const MeowMateApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthService()),
      ],
      child: MaterialApp(
        title: 'MeowMate',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          useMaterial3: true,
          colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFFFFB5B5), // Soft Peach Logo
            primary: const Color(0xFFFF9494), // Warm Coral Pink
            secondary: const Color(0xFFFFD4B2), // Warm Apricot
            background: const Color(0xFFFFFDF9), // Warm Cozy Cream
          ),
          textTheme: GoogleFonts.nunitoTextTheme(
            Theme.of(context).textTheme,
          ),
          cardTheme: CardTheme(
            elevation: 2,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20),
            ),
          ),
        ),
        // Reroute based on active firebase session checks
        home: const AuthWrapper(),
      ),
    );
  }
}

class AuthWrapper extends StatelessWidget {
  const AuthWrapper({super.key});

  @override
  Widget build(BuildContext context) {
    final authService = Provider.of<AuthService>(context);
    return StreamBuilder(
      stream: authService.authStateChanges,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Scaffold(
            body: Center(child: CircularProgressIndicator()),
          );
        }
        if (snapshot.hasData) {
          return const DashboardScreen(); // Root with BottomNavTabs
        }
        return const WelcomeScreen();
      },
    );
  }
}
`
  },
  {
    path: 'lib/models/cat_model.dart',
    name: 'cat_model.dart',
    language: 'dart',
    content: `class CatProfile {
  final String catId;
  final String userId;
  final String catName;
  final String breed;
  final String age;
  final String gender;
  final DateTime birthday;
  final String photoUrl;
  final String favoriteFood;
  final String foodAllergies;
  final String healthNotes;
  final String vaccinationStatus;
  final String dewormingStatus;
  final String neuteredStatus;
  final String vetName;
  final String vetContact;

  CatProfile({
    required this.catId,
    required this.userId,
    required this.catName,
    required this.breed,
    required this.age,
    required this.gender,
    required this.birthday,
    required this.photoUrl,
    required this.favoriteFood,
    required this.foodAllergies,
    required this.healthNotes,
    required this.vaccinationStatus,
    required this.dewormingStatus,
    required this.neuteredStatus,
    required this.vetName,
    required this.vetContact,
  });

  Map<String, dynamic> toMap() {
    return {
      'catId': catId,
      'userId': userId,
      'catName': catName,
      'breed': breed,
      'age': age,
      'gender': gender,
      'birthday': birthday.toIso8601String(),
      'photoUrl': photoUrl,
      'favoriteFood': favoriteFood,
      'foodAllergies': foodAllergies,
      'healthNotes': healthNotes,
      'vaccinationStatus': vaccinationStatus,
      'dewormingStatus': dewormingStatus,
      'neuteredStatus': neuteredStatus,
      'vetName': vetName,
      'vetContact': vetContact,
    };
  }

  factory CatProfile.fromMap(Map<String, dynamic> map) {
    return CatProfile(
      catId: map['catId'] ?? '',
      userId: map['userId'] ?? '',
      catName: map['catName'] ?? '',
      breed: map['breed'] ?? '',
      age: map['age'] ?? '',
      gender: map['gender'] ?? 'Male',
      birthday: DateTime.parse(map['birthday'] ?? DateTime.now().toIso8601String()),
      photoUrl: map['photoUrl'] ?? '',
      favoriteFood: map['favoriteFood'] ?? '',
      foodAllergies: map['foodAllergies'] ?? '',
      healthNotes: map['healthNotes'] ?? '',
      vaccinationStatus: map['vaccinationStatus'] ?? 'Not Vaccinated',
      dewormingStatus: map['dewormingStatus'] ?? 'Overdue',
      neuteredStatus: map['neuteredStatus'] ?? 'Intact',
      vetName: map['vetName'] ?? '',
      vetContact: map['vetContact'] ?? '',
    );
  }
}
`
  },
  {
    path: 'lib/services/auth_service.dart',
    name: 'auth_service.dart',
    language: 'dart',
    content: `import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:flutter/material.dart';

class AuthService with ChangeNotifier {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  // Stream listening to active credentials
  Stream<User?> get authStateChanges => _auth.authStateChanges();

  User? get currentUser => _auth.currentUser;

  // Register with Email and Password
  Future<UserCredential?> registerUser(String email, String password, String ownerName) async {
    try {
      UserCredential result = await _auth.createUserWithEmailAndPassword(
        email: email,
        password: password,
      );
      
      User? user = result.user;
      if (user != null) {
        // Save matching documentation inside Firestore Users section
        await _db.collection('users').doc(user.uid).set({
          'ownerName': ownerName,
          'email': email,
          'createdAt': FieldValue.serverTimestamp(),
        });
      }
      return result;
    } catch (e) {
      debugPrint("Registration error: $e");
      rethrow;
    }
  }

  // Login User
  Future<UserCredential?> login(String email, String password) async {
    try {
      return await _auth.signInWithEmailAndPassword(email: email, password: password);
    } catch (e) {
      debugPrint("Login error: $e");
      rethrow;
    }
  }

  // Password reset email
  Future<void> sendPasswordReset(String email) async {
    await _auth.sendPasswordResetEmail(email: email);
  }

  // Logout current user
  Future<void> logout() async {
    await _auth.signOut();
    notifyListeners();
  }
}
`
  },
  {
    path: 'lib/services/cat_service.dart',
    name: 'cat_service.dart',
    language: 'dart',
    content: `import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/cat_model.dart';

class CatService {
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  // Create or Update Cat Profile
  Future<void> saveCatProfile(CatProfile profile) async {
    await _db.collection('cats').doc(profile.catId).set(
          profile.toMap(),
          SetOptions(merge: true),
        );
  }

  // Stream active feline profile associated with current log
  Stream<CatProfile?> streamCatProfile(String userId) {
    return _db
        .collection('cats')
        .where('userId', isEqualTo: userId)
        .limit(1)
        .snapshots()
        .map((snapshot) {
      if (snapshot.docs.isEmpty) return null;
      return CatProfile.fromMap(snapshot.docs.first.data());
    });
  }

  // Get active model
  Future<CatProfile?> getCatProfile(String userId) async {
    final snapshot = await _db
        .collection('cats')
        .where('userId', isEqualTo: userId)
        .limit(1)
        .get();
        
    if (snapshot.docs.isEmpty) return null;
    return CatProfile.fromMap(snapshot.docs.first.data());
  }
}
`
  },
  {
    path: 'firebase_setup.md',
    name: 'firebase_setup.md',
    language: 'markdown',
    content: `# Linking MeowMate with Firebase

Perform these simple steps to link the Flutter App with real-time Firebase backend storage:

### 1. Initialize FlutterFire CLI
Run the standard FlutterFire console script to auto-generate native configs for iOS, Android, and Web:
\`\`\`bash
npm install -g firebase-tools
firebase login
dart pub global activate flutterfire_cli
flutterfire configure
\`\`\`
This will prompt you to select your Firebase Project and will output \`lib/firebase_options.dart\` automatically.

### 2. Configure Firestore Security Rules
1. Navigate to **Firestore Database** in Firebase Console -> **Rules** tab.
2. Copy and Paste the exact rule limits provided in our \`firestore.rules\` layout.
3. Click Publish.

### 3. Setup Firebase Storage
1. Navigate to **Storage** tab.
2. Ensure you initialize default buckets.
3. Apply standard rules:
\`\`\`javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
\`\`\`

Now run \`flutter run\` on your physical device or simulator and enjoy!
`
  }
];
