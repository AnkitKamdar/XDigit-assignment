import React from 'react';
import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { PersonalInfo } from '../../types';

interface PersonalInfoFormProps {
  initialData?: Partial<PersonalInfo>;
  onDataChange: (data: Partial<PersonalInfo>) => void;
}

const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({
  initialData = {},
  onDataChange,
}) => {
  const { t } = useTranslation();

  const {
    control,
    formState: { errors },
    watch,
  } = useForm<PersonalInfo>({
    defaultValues: {
      name: '',
      nationalId: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      city: '',
      state: '',
      country: '',
      phone: '',
      email: '',
      ...initialData,
    },
    mode: 'onChange',
  });

  React.useEffect(() => {
    const subscription = watch((value) => {
      onDataChange(value as Partial<PersonalInfo>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onDataChange]);

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        {t('personalInfo.title')}
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="name"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.name')}
                error={!!errors.name}
                helperText={errors.name?.message}
                required
                autoComplete="name"
                inputProps={{
                  'aria-describedby': errors.name ? 'name-error' : undefined,
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="nationalId"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 5,
                message: 'National ID must be at least 5 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.nationalId')}
                error={!!errors.nationalId}
                helperText={errors.nationalId?.message}
                required
                autoComplete="off"
                inputProps={{
                  'aria-describedby': errors.nationalId ? 'nationalId-error' : undefined,
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="dateOfBirth"
            control={control}
            rules={{
              required: t('required')
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.dateOfBirth')}
                type="date"
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth?.message}
                required
                sx={{ mt: 0 }}
                slotProps={
                  { inputLabel: { shrink: true }, htmlInput: { 'aria-describedby': errors.dateOfBirth ? 'dateOfBirth-error' : undefined } }
                }
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth error={!!errors.gender} required>
            <InputLabel>{t('personalInfo.gender')}</InputLabel>
            <Controller
              name="gender"
              control={control}
              rules={{
                required: t('required')
              }}
              render={({ field }) => (
                <Select
                  {...field}
                  label={t('personalInfo.gender')}
                  aria-describedby={errors.gender ? 'gender-error' : undefined}
                >
                  <MenuItem value="male">{t('personalInfo.male')}</MenuItem>
                  <MenuItem value="female">{t('personalInfo.female')}</MenuItem>
                  <MenuItem value="other">{t('personalInfo.other')}</MenuItem>
                </Select>
              )}
            />
            {errors.gender && (
              <Typography variant="caption" color="error" id="gender-error">
                {errors.gender.message}
              </Typography>
            )}
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="address"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 10,
                message: 'Address must be at least 10 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.address')}
                multiline
                rows={2}
                error={!!errors.address}
                helperText={errors.address?.message}
                required
                autoComplete="street-address"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="city"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 2,
                message: 'City must be at least 2 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.city')}
                error={!!errors.city}
                helperText={errors.city?.message}
                required
                autoComplete="address-level2"
                slotProps={{
                  htmlInput: { 'aria-describedby': errors.city ? 'city-error' : undefined },
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="state"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 2,
                message: 'State must be at least 2 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.state')}
                error={!!errors.state}
                helperText={errors.state?.message}
                required
                autoComplete="address-level1"
                slotProps={{
                  htmlInput: { 'aria-describedby': errors.state ? 'state-error' : undefined },
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="country"
            control={control}
            rules={{
              required: t('required'),
              minLength: {
                value: 2,
                message: 'Country must be at least 2 characters'
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.country')}
                error={!!errors.country}
                helperText={errors.country?.message}
                required
                autoComplete="country"
                inputProps={{
                  'aria-describedby': errors.country ? 'country-error' : undefined,
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="phone"
            control={control}
            rules={{
              required: t('required'),
              pattern: {
                value: /^[\+]?[0-9\s\-\(\)]{10,}$/,
                message: t('invalidPhone')
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.phone')}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                required
                autoComplete="tel"
                inputProps={{
                  'aria-describedby': errors.phone ? 'phone-error' : undefined,
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="email"
            control={control}
            rules={{
              required: t('required'),
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: t('invalidEmail')
              }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label={t('personalInfo.email')}
                type="email"
                error={!!errors.email}
                helperText={errors.email?.message}
                required
                autoComplete="email"
                inputProps={{
                  'aria-describedby': errors.email ? 'email-error' : undefined,
                }}
              />
            )}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PersonalInfoForm;