import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { CalendarPage } from './pages/Calendar';
import { PatientsPage } from './pages/Patients';
import { MessagesPage } from './pages/Messages';
import { BillingPage } from './pages/Billing';
import { InventoryPage } from './pages/Inventory';
import { PublicBooking } from './pages/PublicBooking';

function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Public Routes */}
        <Route path="/book" element={<PublicBooking />} />
        
        {/* App Routes */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/settings" element={<div className="p-8">Settings Page (Coming Soon)</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;