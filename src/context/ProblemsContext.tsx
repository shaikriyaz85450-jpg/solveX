import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { Problem, Collection, Status } from "@/types/problem";
import { auth, db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

interface ProblemsContextType {
  problems: Problem[];
  collections: Collection[];
  addProblem: (problem: Omit<Problem, "id" | "createdAt">) => Promise<void>;
  updateProblem: (id: string, updates: Partial<Problem>) => Promise<void>;
  deleteProblem: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  toggleStatus: (id: string) => Promise<void>;
}

const ProblemsContext = createContext<ProblemsContextType | null>(null);

export function useProblems() {
  const ctx = useContext(ProblemsContext);
  if (!ctx) {
    throw new Error("useProblems must be used within ProblemsProvider");
  }
  return ctx;
}

export function ProblemsProvider({ children }: { children: React.ReactNode }) {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [collections] = useState<Collection[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  // 🔐 Listen to auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
        fetchProblems(user.uid);
      } else {
        setUserId(null);
        setProblems([]);
      }
    });

    return () => unsub();
  }, []);

  // 🔹 Fetch problems for logged-in user
  const fetchProblems = async (uid: string) => {
    const q = query(
      collection(db, "problems"),
      where("userId", "==", uid)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    })) as Problem[];

    setProblems(data);
  };

  // 🔹 Add problem
  const addProblem = async (
    problem: Omit<Problem, "id" | "createdAt">
  ) => {
    console.log("USER ID:", userId);

    if (!userId) {
      console.error("User not authenticated");
      return;
    }

    await addDoc(collection(db, "problems"), {
      ...problem,
      userId,
      createdAt: new Date().toISOString(),
      status: problem.status ?? "To-Do",
      isFavorite: problem.isFavorite ?? false,
      collectionIds: problem.collectionIds ?? [],
    });

    await fetchProblems(userId);
  };

  // 🔹 Update problem
  const updateProblem = async (
    id: string,
    updates: Partial<Problem>
  ) => {
    await updateDoc(doc(db, "problems", id), updates);
    if (userId) await fetchProblems(userId);
  };

  // 🔹 Delete problem
  const deleteProblem = async (id: string) => {
    await deleteDoc(doc(db, "problems", id));
    if (userId) await fetchProblems(userId);
  };

  // 🔹 Toggle favorite
  const toggleFavorite = async (id: string) => {
    const p = problems.find((p) => p.id === id);
    if (!p) return;

    await updateDoc(doc(db, "problems", id), {
      isFavorite: !p.isFavorite,
    });

    if (userId) await fetchProblems(userId);
  };

  // 🔹 Toggle status
  const toggleStatus = async (id: string) => {
    const p = problems.find((p) => p.id === id);
    if (!p) return;

    const newStatus: Status =
      p.status === "Solved" ? "To-Do" : "Solved";

    await updateDoc(doc(db, "problems", id), {
      status: newStatus,
    });

    if (userId) await fetchProblems(userId);
  };

  return (
    <ProblemsContext.Provider
      value={{
        problems,
        collections,
        addProblem,
        updateProblem,
        deleteProblem,
        toggleFavorite,
        toggleStatus,
      }}
    >
      {children}
    </ProblemsContext.Provider>
  );
}
