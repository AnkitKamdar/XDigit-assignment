import React from 'react';
import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  InputAdornment
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { FamilyFinancialInfo } from '../../types';

interface FamilyFinancialFormProps {
  initialData?: Partial<FamilyFinancialInfo>;
  onDataChange: (data: Partial<FamilyFinancialInfo>) => void;
}

const FamilyFinancialForm: React.FC<FamilyFinancialFormProps> = ({
  initialData = {},
  onDataChange,
}) => {
  const { t } = useTranslation();

  const {
    control,
    formState: { errors },
    watch,
  } = useForm<FamilyFinancialInfo>({
    defaultValues: {
      maritalStatus: '',
      dependents: 0,
      employmentStatus: '',
      monthlyIncome: 0,
      housingStatus: '',
      ...initialData,
    },
    mode: 'onChange',
  });

  React.useEffect(() => {
    const subscription = watch((value) => {
      onDataChange(value as Partial<FamilyFinancialInfo>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onDataChange]);

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        {t('familyFinancial.title')}
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth error={!!errors.maritalStatus} required>
            <InputLabel>{t('familyFinancial.maritalStatus')}</InputLabel>
            <Controller
              name="maritalStatus"
              control={control}
              rules={{
                required: t('required')
              }}
              render={({ field }) => (
                <Select
                  {...field}
                  label={t('familyFinancial.maritalStatus')}
                  aria-describedby={errors.maritalStatus ? 'maritalStatus-error' : undefined}
                >
                  <MenuItem value="single">{t('familyFinancial.single')}</MenuItem>
                  <MenuItem value="married">{t('familyFinancial.married')}</MenuItem>
                  <MenuItem value="divorced">{t('familyFinancial.divorced')}</MenuItem>
                  <MenuItem value="widowed">{t('familyFinancial.widowed')}</MenuItem>
                </Select>
              )}
            />
            {errors.maritalStatus && (
              <Typography variant="caption" color="error" id="maritalStatus-error">
                {errors.maritalStatus.message}
              </Typography>
            )}
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="dependents"
            control={control}
            rules={{
              required: t('required'),
              validate: {
                positive: (value) => {
                  const num = parseInt(value.toString());
                  return (num >= 0) || 'Dependents cannot be negative';
                },
                isNumber: (value) => {
                  const num = parseInt(value.toString());
                  return !isNaN(num) || 'Please enter a valid number';
                }
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('familyFinancial.dependents')}
                error={!!errors.dependents}
                helperText={errors.dependents?.message}
                required
                sx={{ mt: 0 }}
                inputProps={{
                  'aria-describedby': errors.dependents ? 'dependents-error' : undefined,
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                }}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, '');
                  field.onChange(value ? parseInt(value) : 0);
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth error={!!errors.employmentStatus} required>
            <InputLabel>{t('familyFinancial.employmentStatus')}</InputLabel>
            <Controller
              name="employmentStatus"
              control={control}
              rules={{
                required: t('required')
              }}
              render={({ field }) => (
                <Select
                  {...field}
                  label={t('familyFinancial.employmentStatus')}
                  aria-describedby={errors.employmentStatus ? 'employmentStatus-error' : undefined}
                >
                  <MenuItem value="employed">{t('familyFinancial.employed')}</MenuItem>
                  <MenuItem value="unemployed">{t('familyFinancial.unemployed')}</MenuItem>
                  <MenuItem value="self-employed">{t('familyFinancial.selfEmployed')}</MenuItem>
                  <MenuItem value="retired">{t('familyFinancial.retired')}</MenuItem>
                  <MenuItem value="student">{t('familyFinancial.student')}</MenuItem>
                </Select>
              )}
            />
            {errors.employmentStatus && (
              <Typography variant="caption" color="error" id="employmentStatus-error">
                {errors.employmentStatus.message}
              </Typography>
            )}
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="monthlyIncome"
            control={control}
            rules={{
              required: t('required'),
              validate: {
                positive: (value) => {
                  const num = Number(value);
                  return (num >= 0) || 'Income cannot be negative';
                },
                isNumber: (value) => {
                  const num = Number(value);
                  return !isNaN(num) || 'Please enter a valid amount';
                }
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('familyFinancial.monthlyIncome')}
                error={!!errors.monthlyIncome}
                helperText={errors.monthlyIncome?.message}
                required
                sx={{ mt: 0 }}
                InputProps={{
                  startAdornment: <InputAdornment position="start">AED</InputAdornment>,
                }}
                inputProps={{
                  'aria-describedby': errors.monthlyIncome ? 'monthlyIncome-error' : undefined,
                  inputMode: 'decimal',
                  pattern: '[0-9]*\\.?[0-9]*',
                }}
                onChange={(e) => {
                  let value = e.target.value.replace(/[^0-9.]/g, '');

                  const parts = value.split('.');
                  if (parts.length > 2) {
                    value = parts[0] + '.' + parts.slice(1).join('');
                  }
                  e.target.value = value;
                  field.onChange(value ? parseFloat(value) : 0);
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth error={!!errors.housingStatus} required>
            <InputLabel>{t('familyFinancial.housingStatus')}</InputLabel>
            <Controller
              name="housingStatus"
              control={control}
              rules={{
                required: t('required')
              }}
              render={({ field }) => (
                <Select
                  {...field}
                  label={t('familyFinancial.housingStatus')}
                  aria-describedby={errors.housingStatus ? 'housingStatus-error' : undefined}
                >
                  <MenuItem value="owned">{t('familyFinancial.owned')}</MenuItem>
                  <MenuItem value="rented">{t('familyFinancial.rented')}</MenuItem>
                  <MenuItem value="family-home">{t('familyFinancial.familyHome')}</MenuItem>
                  <MenuItem value="homeless">{t('familyFinancial.homeless')}</MenuItem>
                </Select>
              )}
            />
            {errors.housingStatus && (
              <Typography variant="caption" color="error" id="housingStatus-error">
                {errors.housingStatus.message}
              </Typography>
            )}
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FamilyFinancialForm;