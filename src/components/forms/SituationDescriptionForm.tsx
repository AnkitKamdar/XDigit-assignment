import React from 'react';
import {
  Grid,
  TextField,
  Typography,
  Box
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { SituationDescriptions } from '../../types';
import AIAssistance from '../common/AIAssistance';

interface SituationDescriptionFormProps {
  initialData?: Partial<SituationDescriptions>;
  onDataChange: (data: Partial<SituationDescriptions>) => void;
}

const SituationDescriptionForm: React.FC<SituationDescriptionFormProps> = ({
  initialData = {},
  onDataChange,
}) => {
  const { t } = useTranslation();

  const {
    control,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SituationDescriptions>({
    defaultValues: {
      currentFinancialSituation: '',
      employmentCircumstances: '',
      reasonForApplying: '',
      ...initialData,
    },
    mode: 'onChange',
  });

  React.useEffect(() => {
    const subscription = watch((value) => {
      onDataChange(value as Partial<SituationDescriptions>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onDataChange]);

  const handleAISuggestion = (field: keyof SituationDescriptions, suggestion: string) => {
    setValue(field, suggestion, { shouldValidate: true });
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        {t('situationDescription.title')}
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="currentFinancialSituation"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 20,
                message: 'Please provide more details (at least 20 characters)'
              }
            }}
            render={({ field }) => (
              <Box>
                <TextField
                  {...field}
                  fullWidth
                  label={t('situationDescription.currentFinancialSituation')}
                  multiline
                  rows={4}
                  error={!!errors.currentFinancialSituation}
                  helperText={errors.currentFinancialSituation?.message}
                  required
                  placeholder={t('situationDescription.currentFinancialPlaceholder')}
                />
                <AIAssistance
                  fieldType="financial"
                  currentValue={field.value || ''}
                  onSuggestionAccept={(suggestion) => handleAISuggestion('currentFinancialSituation', suggestion)}
                />
              </Box>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="employmentCircumstances"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 20,
                message: 'Please provide more details (at least 20 characters)'
              }
            }}
            render={({ field }) => (
              <Box>
                <TextField
                  {...field}
                  fullWidth
                  label={t('situationDescription.employmentCircumstances')}
                  multiline
                  rows={4}
                  error={!!errors.employmentCircumstances}
                  helperText={errors.employmentCircumstances?.message}
                  required
                  placeholder={t('situationDescription.employmentPlaceholder')}
                />
                <AIAssistance
                  fieldType="employment"
                  currentValue={field.value || ''}
                  onSuggestionAccept={(suggestion) => handleAISuggestion('employmentCircumstances', suggestion)}
                />
              </Box>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="reasonForApplying"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 20,
                message: 'Please provide more details (at least 20 characters)'
              }
            }}
            render={({ field }) => (
              <Box>
                <TextField
                  {...field}
                  fullWidth
                  label={t('situationDescription.reasonForApplying')}
                  multiline
                  rows={4}
                  error={!!errors.reasonForApplying}
                  helperText={errors.reasonForApplying?.message}
                  required
                  placeholder={t('situationDescription.reasonPlaceholder')}
                />
                <AIAssistance
                  fieldType="reason"
                  currentValue={field.value || ''}
                  onSuggestionAccept={(suggestion) => handleAISuggestion('reasonForApplying', suggestion)}
                />
              </Box>
            )}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default SituationDescriptionForm;