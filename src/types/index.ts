export interface PersonalInfo {
  name: string;
  nationalId: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
}

export interface FamilyFinancialInfo {
  maritalStatus: string;
  dependents: number;
  employmentStatus: string;
  monthlyIncome: number;
  housingStatus: string;
}

export interface SituationDescriptions {
  currentFinancialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

export interface ApplicationData extends PersonalInfo, FamilyFinancialInfo, SituationDescriptions {}


export type FormStep = 1 | 2 | 3;

export interface ApplicationContextType {
  currentStep: FormStep;
  applicationData: Partial<ApplicationData>;
  updateApplicationData: (data: Partial<ApplicationData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  clearLocalStorage: () => void;
  submitApplication: () => Promise<void>;
}