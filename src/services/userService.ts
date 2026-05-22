import { collection, query, onSnapshot, orderBy, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { UserProfile } from '@/src/types';

export function subscribeToUsers(callback: (users: UserProfile[]) => void) {
  const q = query(
    collection(db, 'users'),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const users = snapshot.docs.map(doc => ({
      ...doc.data(),
      uid: doc.id
    })) as UserProfile[];
    callback(users);
  }, (error) => {
    console.error("Error subscribing to users:", error);
  });
}

export async function updateUserRole(uid: string, role: 'admin' | 'user') {
  const userRef = doc(db, 'users', uid);
  try {
    await updateDoc(userRef, { role });
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
}
