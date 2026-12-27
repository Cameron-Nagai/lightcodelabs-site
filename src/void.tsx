import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import VoidRentals from './VoidRentals';
import './index.css';
import './void.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VoidRentals />
  </StrictMode>
);
