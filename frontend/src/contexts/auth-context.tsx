// contexts/auth-context.tsx
"use client";
import type { ReactNode } from "react";
import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type { User } from "@/lib/types";
import { useData } from "./data-context";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  sendPin: (email: string) => Promise<boolean>;
  verifyPin: (email: string, pin: string) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const dataContext = useData();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUser({ id: userDoc.id, ...userDoc.data() } as User);
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isLoading && user) {
      const fullUser = dataContext.findUserById(user.id);
      if (fullUser) {
        setUser(fullUser);
      }
    }
  }, [dataContext.users, isLoading]);

  const sendPin = async (email: string): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/send-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      return data.status === "success";
    } catch (error) {
      console.error("Error sending PIN:", error);
      return false;
    }
  };

  const verifyPin = async (email: string, pin: string): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pin }),
      });
      const data = await response.json();
      return data.status === "success";
    } catch (error) {
      console.error("Error verifying PIN:", error);
      return false;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      console.error("Firebase login error:", error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Firebase logout error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, sendPin, verifyPin, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};