import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Box,
  CircularProgress,
  Alert,
  IconButton
} from '@mui/material';
import { SmartToy, Close } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { generateSuggestion } from '../../services/openai';

interface AIAssistanceProps {
  fieldType: 'financial' | 'employment' | 'reason';
  currentValue: string;
  onSuggestionAccept: (suggestion: string) => void;
}

const AIAssistance: React.FC<AIAssistanceProps> = ({
  fieldType,
  currentValue,
  onSuggestionAccept,
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [editedSuggestion, setEditedSuggestion] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleOpen = () => {
    setOpen(true);
    setError(null);
    setSuggestion('');
    setEditedSuggestion('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleGenerateSuggestion = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await generateSuggestion(fieldType, currentValue);

      if (response.error) {
        setError(response.error);
      } else {
        setSuggestion(response.suggestion);
        setEditedSuggestion(response.suggestion);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = () => {
    onSuggestionAccept(editedSuggestion);
    handleClose();
  };

  const handleEdit = (value: string) => {
    setEditedSuggestion(value);
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<SmartToy />}
        onClick={handleOpen}
        size="small"
        sx={{ mt: 1 }}
        aria-label={t('helpMeWrite')}
      >
        {t('helpMeWrite')}
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        aria-labelledby="ai-assistance-dialog"
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">{t('aiSuggestion')}</Typography>
            <IconButton onClick={handleClose} aria-label="close">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          {!suggestion && !loading && !error && (
            <Box textAlign="center" py={2}>
              <Typography variant="body1" gutterBottom>
                Click "Generate Suggestion" to get AI assistance with writing this field.
              </Typography>
              <Button
                variant="contained"
                onClick={handleGenerateSuggestion}
                startIcon={<SmartToy />}
                disabled={loading}
              >
                Generate Suggestion
              </Button>
            </Box>
          )}

          {loading && (
            <Box display="flex" justifyContent="center" alignItems="center" py={4}>
              <CircularProgress />
              <Typography variant="body2" sx={{ ml: 2 }}>
                {t('loading')}
              </Typography>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
              <Button
                variant="text"
                onClick={handleGenerateSuggestion}
                sx={{ mt: 1 }}
                disabled={loading}
              >
                Try Again
              </Button>
            </Alert>
          )}

          {suggestion && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                AI Generated Suggestion:
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={6}
                value={editedSuggestion}
                onChange={(e) => handleEdit(e.target.value)}
                variant="outlined"
                placeholder="Edit the suggestion as needed..."
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                You can edit this suggestion before accepting it.
              </Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            {t('cancel')}
          </Button>
          {suggestion && (
            <>
              <Button onClick={handleGenerateSuggestion} disabled={loading}>
                Generate New
              </Button>
              <Button
                onClick={handleAccept}
                variant="contained"
                disabled={!editedSuggestion.trim()}
              >
                {t('accept')}
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AIAssistance;