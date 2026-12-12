import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { DataProvider } from './context/DataContext';
import { ProfileProvider } from './context/ProfileContext';
import { ToastProvider } from './context/ToastContext';
import './styles/base.css';
import './styles/tasks.css';
import './styles/courses.css';
import './styles/filters.css';
import './styles/profile.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <ProfileProvider>
          <DataProvider>
            <App />
          </DataProvider>
        </ProfileProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
);
