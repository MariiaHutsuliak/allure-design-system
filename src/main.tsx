import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/urbanist/400.css';
import '@fontsource/urbanist/500.css';
import '@fontsource/urbanist/600.css';
import './styles/tokens.css';
import './components/CpwCalculatorCard/CpwCalculatorCard.css';
import './components/CpwCalculatorCard/CpwWithHelp.css';
import './playground/shell.css';
import { Playground } from './playground/StorybookPlayground';

createRoot(document.getElementById('root')!).render(<Playground />);
