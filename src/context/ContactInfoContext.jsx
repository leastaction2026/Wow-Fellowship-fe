import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { contactInfoService } from '../services/contactInfo.service';

const ContactInfoContext = createContext(null);

export function ContactInfoProvider({ children }) {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshContactInfo = useCallback(async () => {
    try {
      const data = await contactInfoService.getPublic();
      setContactInfo(data);
      setError('');
      return data;
    } catch {
      setError('Unable to load contact information right now.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContactInfo();
  }, [refreshContactInfo]);

  const updateContactInfoCache = useCallback((nextData) => {
    if (!nextData) return;
    setContactInfo({
      website: nextData.website,
      email: nextData.email,
      instagram: nextData.instagram,
      location: nextData.location,
      whatsapp: nextData.whatsapp || '',
      updatedAt: nextData.updatedAt,
    });
    setError('');
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      contactInfo,
      loading,
      error,
      refreshContactInfo,
      updateContactInfoCache,
    }),
    [contactInfo, loading, error, refreshContactInfo, updateContactInfoCache]
  );

  return <ContactInfoContext.Provider value={value}>{children}</ContactInfoContext.Provider>;
}

export function useContactInfo() {
  const ctx = useContext(ContactInfoContext);
  if (!ctx) {
    throw new Error('useContactInfo must be used inside ContactInfoProvider');
  }
  return ctx;
}
