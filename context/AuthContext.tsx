'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export type UserRole = 'customer' | 'admin' | 'superadmin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company?: string;
  portal?: 'retail' | 'leisure';
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  firebaseUser: FirebaseUser | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Try to fetch user data from all collections.
        // Prefer `leisure_users` so leisure admins are correctly detected when a user exists in both collections.
          let userDoc = await getDoc(doc(db, 'leisure_users', firebaseUser.uid));
        
          if (!userDoc.exists()) {
            userDoc = await getDoc(doc(db, 'retail_users', firebaseUser.uid));
          }

          if (!userDoc.exists()) {
            userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          }
        
        if (userDoc.exists()) {
          const userData = userDoc.data() as User;
          setUser(userData);
          setFirebaseUser(firebaseUser);
        }
      } else {
        setUser(null);
        setFirebaseUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string, role: UserRole) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Try to get user from leisure_users first, then retail_users, then users.
      // This ensures leisure admins are correctly detected when a user exists in multiple collections.
      let userDoc = await getDoc(doc(db, 'leisure_users', userCredential.user.uid));
      
      if (!userDoc.exists()) {
        userDoc = await getDoc(doc(db, 'retail_users', userCredential.user.uid));
      }

      if (!userDoc.exists()) {
        userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
      }
      
      if (userDoc.exists()) {
        const userData = userDoc.data() as User;
        
        // Check if role matches - allow superadmin to login as admin since UI doesn't show superadmin option
        console.log('Login attempt:', { userRole: userData.role, selectedRole: role, portal: userData.portal });
        const isValidRole = userData.role === role || (userData.role === 'superadmin' && role === 'admin');
        console.log('Is valid role:', isValidRole);
        
        if (!isValidRole) {
          await signOut(auth);
          throw new Error('Invalid credentials for this role. Please select the correct role.');
        }
        
        setUser(userData);
        setFirebaseUser(userCredential.user);
        
        // Redirect based on portal and actual user role (not UI selection)
        if (userData.portal === 'leisure') {
          if (userData.role === 'superadmin') {
            router.push('/admin/leisure/superadmin');
          } else if (userData.role === 'admin') {
            router.push('/admin/leisure/hotels');
          } else {
            router.push('/customer/leisure');
          }
        } else {
          // Default to retail
          if (role === 'admin') {
            router.push('/admin/dashboard');
          } else {
            router.push('/customer/dashboard');
          }
        }
      } else {
        throw new Error('User data not found');
      }
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const logout = async () => {
    try {
      // Prevent page guards from redirecting during sign-out
      setIsLoading(true);
      await signOut(auth);
      setUser(null);
      setFirebaseUser(null);
      // Use a full-page navigation to avoid client-side guards triggering redirects back
      if (typeof window !== 'undefined') {
        window.location.assign('/');
      } else {
        await router.push('/');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
    finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
