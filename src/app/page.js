
import * as React from 'react';
import Button from '@mui/material/Button';

export default function Home() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <h1>Welcome to Next.js with Material-UI</h1>
      <Button variant="contained" color="primary">
        Material-UI Button
      </Button>
    </main>
  );
}
