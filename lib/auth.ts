import { User, UserRole } from '@/context/AuthContext';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  company?: string;
}

/**
 * Register a new user with Firebase
 */
export async function registerUser(data: RegisterData): Promise<User> {
  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    // Create user document in Firestore
    const userData: User = {
      id: userCredential.user.uid,
      name: data.name,
      email: data.email,
      role: data.role,
      company: data.company,
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'retail_users', userCredential.user.uid), userData);

    return userData;
  } catch (error: any) {
    throw new Error(error.message || 'Registration failed');
  }
}

/**
 * Authenticate a user with Firebase
 */
export async function authenticateUser(email: string, password: string, role: UserRole): Promise<User | null> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'retail_users', userCredential.user.uid));
    
    if (userDoc.exists()) {
      const userData = userDoc.data() as User;
      
      // Check if role matches
      if (userData.role !== role) {
        await firebaseSignOut(auth);
        return null;
      }
      
      return userData;
    }
    
    return null;
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

/**
 * Get current authenticated user from Firebase
 */
export async function getCurrentUser(): Promise<User | null> {
  const currentUser = auth.currentUser;
  
  if (!currentUser) return null;
  
  try {
    const userDoc = await getDoc(doc(db, 'retail_users', currentUser.uid));
    if (userDoc.exists()) {
      return userDoc.data() as User;
    }
  } catch (error) {
    console.error('Error fetching current user:', error);
  }
  
  return null;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return auth.currentUser !== null;
}

/**
 * Check if user has specific role
 */
export async function hasRole(role: UserRole): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === role;
}

/**
 * Logout current user from Firebase
 */
export async function logoutUser(): Promise<void> {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
}
