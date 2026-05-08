import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { db, firebaseEnabled } from '../firebase';
import { License } from '../types';

const LICENSES_COLLECTION = 'licenses';
const STORAGE_KEY = 'licenses_local';

const getLocalLicenses = (): License[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as License[];
  } catch (error) {
    console.error('Error reading local licenses:', error);
    return [];
  }
};

const saveLocalLicenses = (licenses: License[]) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(licenses));
};

const generateLocalId = (): string => {
  return `${new Date().toISOString()}-${Math.random().toString(36).slice(2, 8)}`;
};

export const licenseService = {
  async getAllLicenses(): Promise<License[]> {
    if (!firebaseEnabled) {
      return getLocalLicenses();
    }

    try {
      const querySnapshot = await getDocs(collection(db, LICENSES_COLLECTION));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as License));
    } catch (error) {
      console.error('Error getting licenses:', error);
      return getLocalLicenses();
    }
  },

  async addLicense(license: License): Promise<string | null> {
    if (!firebaseEnabled) {
      const licenses = getLocalLicenses();
      const newId = license.id || generateLocalId();
      const newLicense = { ...license, id: newId };
      licenses.push(newLicense);
      saveLocalLicenses(licenses);
      return newId;
    }

    try {
      const { id, ...payload } = license;
      const docRef = await addDoc(collection(db, LICENSES_COLLECTION), payload);
      return docRef.id;
    } catch (error) {
      console.error('Error adding license:', error);
      return null;
    }
  },

  async updateLicense(id: string, license: Partial<License>): Promise<boolean> {
    if (!firebaseEnabled) {
      const licenses = getLocalLicenses();
      const index = licenses.findIndex(l => l.id === id);
      if (index === -1) return false;
      licenses[index] = { ...licenses[index], ...license, id } as License;
      saveLocalLicenses(licenses);
      return true;
    }

    try {
      const { id: licenseId, ...payload } = license;
      const docRef = doc(db, LICENSES_COLLECTION, id);
      await updateDoc(docRef, payload);
      return true;
    } catch (error) {
      console.error('Error updating license:', error);
      return false;
    }
  },

  async deleteLicense(id: string): Promise<boolean> {
    if (!firebaseEnabled) {
      const licenses = getLocalLicenses().filter(l => l.id !== id);
      saveLocalLicenses(licenses);
      return true;
    }

    try {
      await deleteDoc(doc(db, LICENSES_COLLECTION, id));
      return true;
    } catch (error) {
      console.error('Error deleting license:', error);
      return false;
    }
  },

  async searchLicenses(searchTerm: string): Promise<License[]> {
    if (!firebaseEnabled) {
      const lower = searchTerm.toLowerCase();
      return getLocalLicenses().filter(license =>
        license.companyName.toLowerCase().includes(lower) ||
        license.licenseType.toLowerCase().includes(lower) ||
        license.email.toLowerCase().includes(lower)
      );
    }

    try {
      const q = query(
        collection(db, LICENSES_COLLECTION),
        where('companyName', '>=', searchTerm),
        where('companyName', '<=', searchTerm + '\uf8ff')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as License));
    } catch (error) {
      console.error('Error searching licenses:', error);
      return [];
    }
  }
};