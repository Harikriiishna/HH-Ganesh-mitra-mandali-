import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AppLanguage = 'en' | 'kn';

interface LanguageContextType {
  language: AppLanguage;
  isKannada: boolean;
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  tr: (enText: string, knText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'gmm_language_preference';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'kn' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.setAttribute('lang', language === 'kn' ? 'kn' : 'en');
  }, [language]);

  const setLanguage = useCallback((lang: AppLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'kn' : 'en');
  }, [language, setLanguage]);

  const tr = useCallback(
    (enText: string, knText: string) => {
      return language === 'kn' ? knText : enText;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isKannada: language === 'kn',
        setLanguage,
        toggleLanguage,
        tr,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
