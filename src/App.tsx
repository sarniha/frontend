import React, { useState } from 'react';
import { AlumniDashboard } from './components/AlumniDashboard';
import { useAlumni } from './hooks/useAlumni';

function App() {
  const { alumni } = useAlumni();

  return (
    <AlumniDashboard alumni={alumni} />
  );
}

export default App;