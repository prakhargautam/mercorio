import React from 'react';
import { createRoot } from 'react-dom/client';
import { SettingsDialog } from './settings-dialog';
import './style.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><SettingsDialog /></React.StrictMode>);
