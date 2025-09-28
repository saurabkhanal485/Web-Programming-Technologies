
import React from 'react';
import { createRoot } from 'react-dom/client';
import Test from './Test'; // Make sure the path to your Test component is correct.

const container = document.getElementById('root');
const root = createRoot(container);

root.render(<Test />);