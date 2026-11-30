import React from 'react';
import { createRoot } from 'react-dom/client';
import { BulkSelection } from './bulk-selection';
import './style.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><BulkSelection /></React.StrictMode>);
