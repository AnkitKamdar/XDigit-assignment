import React from 'react';
import { CssBaseline } from '@mui/material';
import { ApplicationProvider } from './contexts/ApplicationContext';
import ApplicationWizard from './components/ApplicationWizard';
import './utils/i18n';

function App() {
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      document.dir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    }
  }, []);

  return (
    <>
      <CssBaseline />
      <ApplicationProvider>
        <ApplicationWizard />
      </ApplicationProvider>
    </>
  );
}

export default App;
