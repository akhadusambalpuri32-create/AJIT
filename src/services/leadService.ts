import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  serverTimestamp,
  getDocs
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { Lead, LeadStatus } from '@/src/types';

export const createLead = async (leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
  try {
    const leadsRef = collection(db, 'leads');
    await addDoc(leadsRef, {
      ...leadData,
      status: 'New',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'leads');
  }
};

export const updateLeadStatus = async (leadId: string, status: LeadStatus) => {
  try {
    const leadRef = doc(db, 'leads', leadId);
    await updateDoc(leadRef, {
      status,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `leads/${leadId}`);
  }
};

export const subscribeToLeads = (userId: string, isAdmin: boolean, callback: (leads: Lead[]) => void) => {
  const leadsRef = collection(db, 'leads');
  let q;
  
  if (isAdmin) {
    q = query(leadsRef, orderBy('createdAt', 'desc'));
  } else {
    q = query(leadsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  }

  return onSnapshot(q, (snapshot) => {
    const leads: Lead[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    } as Lead));
    callback(leads);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'leads');
  });
};
