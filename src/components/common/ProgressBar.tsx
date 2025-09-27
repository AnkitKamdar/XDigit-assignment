import React from 'react';
import { Box, Stepper, Step, StepLabel, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import type { FormStep } from '../../types';

interface ProgressBarProps {
  currentStep: FormStep;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  const { t } = useTranslation();

  const steps = [
    { label: t('progressBar.step1'), step: 1 },
    { label: t('progressBar.step2'), step: 2 },
    { label: t('progressBar.step3'), step: 3 },
  ];

  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Stepper activeStep={currentStep - 1} alternativeLabel>
        {steps.map((step) => (
          <Step key={step.step}>
            <StepLabel>
              <Typography variant="caption" sx={{ fontWeight: 500 }}>
                {step.label}
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default ProgressBar;