import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { ApplicationData, ApplicationContextType, FormStep } from '../types';

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

export const useApplication = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
};

interface ApplicationProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'social-support-application';

export const ApplicationProvider: React.FC<ApplicationProviderProps> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [applicationData, setApplicationData] = useState<Partial<ApplicationData>>({});

  const loadFromLocalStorage = useCallback(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { currentStep: savedStep, applicationData: savedData } = JSON.parse(saved);
        setCurrentStep(savedStep);
        setApplicationData(savedData);
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }, []);

  const saveToLocalStorage = useCallback(() => {
    const dataToSave = {
      currentStep,
      applicationData,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [currentStep, applicationData]);

  const updateApplicationData = (data: Partial<ApplicationData>) => {
    setApplicationData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => (prev + 1) as FormStep);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => (prev - 1) as FormStep);
    }
  };

  const clearLocalStorage = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCurrentStep(1);
    setApplicationData({});
  }, []);

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  const submitApplication = async (): Promise<void> => {
    console.log('Submitting application...', applicationData);
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(applicationData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit application');
      }

      localStorage.removeItem(STORAGE_KEY);

      console.log('Application submitted successfully');
    } catch (error) {
      console.error('Error submitting application:', error);
      throw error;
    }
  };

  const [isInitialLoad, setIsInitialLoad] = React.useState(true);

  useEffect(() => {
    const keys = Object.keys(applicationData);
    if (keys.length > 0 && !isInitialLoad) {
      const timeoutId = setTimeout(() => {
        saveToLocalStorage();
      }, 300);
      return () => clearTimeout(timeoutId);
    } else if (isInitialLoad && keys.length > 0) {
      setIsInitialLoad(false);
    }
  }, [applicationData, currentStep, saveToLocalStorage, isInitialLoad]);

  const value: ApplicationContextType = {
    currentStep,
    applicationData,
    updateApplicationData,
    nextStep,
    prevStep,
    saveToLocalStorage,
    loadFromLocalStorage,
    clearLocalStorage,
    submitApplication,
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
};