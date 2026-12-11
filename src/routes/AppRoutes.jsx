import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from '../components/ScrollToTop';
import { AuthProvider } from '../context/AuthContext';
import { ContactInfoProvider } from '../context/ContactInfoContext';
import { AdminLayout } from '../layouts/AdminLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { AboutPage } from '../public/pages/AboutPage';
import { ContactPage } from '../public/pages/ContactPage';
import { GalleryPage } from '../public/pages/GalleryPage';
import { GatheringsPage } from '../public/pages/GatheringsPage';
import { HomePage } from '../public/pages/HomePage';
import { WhatWeDoPage } from '../public/pages/WhatWeDoPage';
import { AdminLoginPage } from '../admin/pages/AdminLoginPage';
import { AdminSettingsPage } from '../admin/pages/AdminSettingsPage';
import { ContactInfoPage } from '../admin/pages/ContactInfoPage';
import { DashboardOverviewPage } from '../admin/pages/DashboardOverviewPage';
import { EnquiriesPage } from '../admin/pages/EnquiriesPage';
import { GalleryManagementPage } from '../admin/pages/GalleryManagementPage';
import { ADMIN_ROLES } from '../utils/constants';
import { GuestAdminRoute } from './GuestAdminRoute';
import { ProtectedRoute } from './ProtectedRoute';

export function AppRoutes() {
  return (
    <AuthProvider>
      <ContactInfoProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Website Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/what-we-do" element={<WhatWeDoPage />} />
              <Route path="/gatherings" element={<GatheringsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Guest Admin Authentication Route */}
            <Route element={<GuestAdminRoute />}>
              <Route path="/admin/login" element={<AdminLoginPage />} />
            </Route>

            {/* Protected Admin Dashboard Routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={[ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN]} />
              }
            >
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardOverviewPage />} />
                <Route path="enquiries" element={<EnquiriesPage />} />
                <Route path="gallery" element={<GalleryManagementPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />

                {/* SUPER_ADMIN Only Contact Information Management */}
                <Route element={<ProtectedRoute allowedRoles={[ADMIN_ROLES.SUPER_ADMIN]} />}>
                  <Route path="contact-info" element={<ContactInfoPage />} />
                </Route>

                {/* Redirect removed or unavailable admin routes to Dashboard Overview */}
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ContactInfoProvider>
    </AuthProvider>
  );
}
