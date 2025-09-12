import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// English-only translations
const translations = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.python-automation': 'Python Automation',
    'nav.pricing': 'Pricing',
    'nav.login': 'Login',
    'nav.start-free': 'Start Free',

    // Hero Section
    'hero.title.1': 'The',
    'hero.title.2': 'Python IDE',
    'hero.title.3': 'definitive for',
    'hero.title.4': 'Automation',
    'hero.subtitle': 'Execute robust Python code, integrate seamlessly with n8n, Make and Zapier via webhooks. Pre-installed libraries, complete environment, instant results.',
    'hero.pill.2': 'Ready Webhooks',
    'hero.pill.3': 'Integrates with n8n',
    'hero.cta': 'Start Free Now',

    // Features
    'features.title': 'Supercharge Your Favorite Tools',
    'features.subtitle': 'NodePY doesn\'t replace n8n, Make or Zapier - it supercharges them with robust Python automation',

    // Pricing
    'pricing.title': 'Free Python IDE',
    'pricing.subtitle': 'Complete Python environment with ready webhooks - all free to boost your automations',
    
    // Final CTA Section
    'cta.title': 'Ready to Revolutionize your Automations?',
    'cta.subtitle': 'Join thousands of developers who have already discovered the power of Python automation',
    'cta.button': 'Start Now - It\'s Free',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const language: Language = 'en';

  const t = (key: string): string => {
    return translations.en[key as keyof typeof translations.en] || key;
  };

  const setLanguage = () => {
    // Language is fixed to English only
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
