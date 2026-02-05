import React from 'react';
import { USE_FIREBASE_EMULATOR } from '../firebase';
import { isDevEnabled } from '../dev/devSettings';
import { Box, Chip } from '@mui/material';

const DeveloperToolbar: React.FC = () => {
  if (!isDevEnabled()) return null;

  return (
    <Box sx={{ display: 'inline-flex', gap: 1, alignItems: 'center' }}>
      <Box sx={{ display: 'inline-flex', gap: 1, alignItems: 'center', fontSize: 12 }}>
        {USE_FIREBASE_EMULATOR ? (
          <Chip label="Emulator" color="success" size="small" />
        ) : (
          <Chip label="Dev (no emulator)" color="warning" size="small" />
        )}
      </Box>
    </Box>
  );
};

export default DeveloperToolbar;
