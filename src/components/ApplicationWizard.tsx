import React, { useState } from 'react';
import {
  Container,
  Paper,
  Box,
  Button,
  Alert,
  Snackbar,
  Typography,
  CircularProgress
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useApplication } from '../contexts/ApplicationContext';
import ProgressBar from './common/ProgressBar';
import LanguageToggle from './common/LanguageToggle';
import PersonalInfoForm from './forms/PersonalInfoForm';
import FamilyFinancialForm from './forms/FamilyFinancialForm';
import SituationDescriptionForm from './forms/SituationDescriptionForm';
import { initializeOpenAI } from '../services/openai';

const ApplicationWizard: React.FC = () => {
  const { t } = useTranslation();
  const {
    currentStep,
    applicationData,
    updateApplicationData,
    nextStep,
    prevStep,
    clearLocalStorage,
    submitApplication,
  } = useApplication();

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  React.useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (apiKey) {
      initializeOpenAI(apiKey);
    }
  }, []);

  const validateCurrentStep = (): boolean => {
    setValidationErrors([]);

    const requiredFields = getRequiredFieldsForStep(currentStep);
    const missingFields: string[] = [];
    requiredFields.forEach(field => {
      const value = (applicationData as any)[field];
      if (!value || (typeof value === 'string' && value.trim() === '')) {
        missingFields.push(getFieldLabel(field));
      }
    });

    if (missingFields.length > 0) {
      console.log('Validation failed - missing fields:', missingFields);
      setValidationErrors([`Please fill in all required fields: ${missingFields.join(', ')}`]);
      return false;
    }

    return true;
  };

  const getRequiredFieldsForStep = (step: number): string[] => {
    switch (step) {
      case 1:
        return ['name', 'nationalId', 'dateOfBirth', 'gender', 'address', 'city', 'state', 'country', 'phone', 'email'];
      case 2:
        return ['maritalStatus', 'dependents', 'employmentStatus', 'monthlyIncome', 'housingStatus'];
      case 3:
        return ['currentFinancialSituation', 'employmentCircumstances', 'reasonForApplying'];
      default:
        return [];
    }
  };

  const getFieldLabel = (fieldId: string): string => {
    switch (fieldId) {
      // Step 1 fields
      case 'name': return t('personalInfo.name');
      case 'nationalId': return t('personalInfo.nationalId');
      case 'dateOfBirth': return t('personalInfo.dateOfBirth');
      case 'gender': return t('personalInfo.gender');
      case 'address': return t('personalInfo.address');
      case 'city': return t('personalInfo.city');
      case 'state': return t('personalInfo.state');
      case 'country': return t('personalInfo.country');
      case 'phone': return t('personalInfo.phone');
      case 'email': return t('personalInfo.email');
      // Step 2 fields
      case 'maritalStatus': return t('familyFinancial.maritalStatus');
      case 'dependents': return t('familyFinancial.dependents');
      case 'employmentStatus': return t('familyFinancial.employmentStatus');
      case 'monthlyIncome': return t('familyFinancial.monthlyIncome');
      case 'housingStatus': return t('familyFinancial.housingStatus');
      // Step 3 fields
      case 'currentFinancialSituation': return t('situationDescription.currentFinancialSituation');
      case 'employmentCircumstances': return t('situationDescription.employmentCircumstances');
      case 'reasonForApplying': return t('situationDescription.reasonForApplying');
      default:
        return fieldId; // fallback
    }
  };

  const handleNext = () => {
    const isValid = validateCurrentStep();
    if (isValid) {
      nextStep();
    }
  };

  const handlePrevious = () => {
    setValidationErrors([]);
    prevStep();
  };


  const handleSubmit = async () => {
    const isValid = validateCurrentStep();
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitApplication();
      setSubmitSuccess(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoForm
            initialData={applicationData}
            onDataChange={updateApplicationData}
          />
        );
      case 2:
        return (
          <FamilyFinancialForm
            initialData={applicationData}
            onDataChange={updateApplicationData}
          />
        );
      case 3:
        return (
          <SituationDescriptionForm
            initialData={applicationData}
            onDataChange={updateApplicationData}
          />
        );
      default:
        return null;
    }
  };

  const isLastStep = currentStep === 3;
  const isFirstStep = currentStep === 1;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <LanguageToggle />

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" align="center" gutterBottom>
            {t('appTitle')}
          </Typography>
          <ProgressBar currentStep={currentStep} />
        </Box>


        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Alert severity="error" sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Please fix the following errors:
            </Typography>
            <ul>
              {validationErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}

        {/* Form Content */}
        <Box sx={{ mb: 4 }}>
          {renderCurrentStep()}
        </Box>

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              onClick={handlePrevious}
              disabled={isFirstStep || isSubmitting}
            >
              {t('previous')}
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={clearLocalStorage}
              disabled={isSubmitting}
            >
              Start Over
            </Button>
          </Box>

          {isLastStep ? (
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
            >
              {isSubmitting ? t('loading') : t('submit')}
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={isSubmitting}
            >
              {t('next')}
            </Button>
          )}
        </Box>
      </Paper>


      {/* Success/Error Snackbars */}
      <Snackbar
        open={submitSuccess}
        autoHideDuration={6000}
        onClose={() => setSubmitSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setSubmitSuccess(false)} severity="success">
          Application submitted successfully!
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!submitError}
        autoHideDuration={6000}
        onClose={() => setSubmitError(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setSubmitError(null)} severity="error">
          {submitError}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ApplicationWizard;