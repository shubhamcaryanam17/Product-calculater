import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminLoginPage from './admin/AdminLoginPage'
import ChangePasswordPage from './admin/ChangePasswordPage'
import CustomerEnquiriesPage from './admin/CustomerEnquiriesPage'
import DashboardOverviewPage from './admin/DashboardOverviewPage'
import DepreciationRulesPage from './admin/DepreciationRulesPage'
import ManageBrandsPage from './admin/ManageBrandsPage'
import ManageCategoriesPage from './admin/ManageCategoriesPage'
import ManageModelsPage from './admin/ManageModelsPage'
import ManagePricingPage from './admin/ManagePricingPage'
import ManageProductsPage from './admin/ManageProductsPage'
import ManageVariantsPage from './admin/ManageVariantsPage'
import ReportsAnalyticsPage from './admin/ReportsAnalyticsPage'
import ValuationHistoryPage from './admin/ValuationHistoryPage'
import WebsiteSettingsPage from './admin/WebsiteSettingsPage'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'
import { AppDataProvider } from './hooks/useAppData'
import { ToastProvider } from './hooks/useToast'
import AdminLayout from './layouts/AdminLayout'
import PublicLayout from './layouts/PublicLayout'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import HowItWorksPage from './pages/HowItWorksPage'
import NotFoundPage from './pages/NotFoundPage'
import ResultPage from './pages/ResultPage'

export default function App() {
  return (
    <AppDataProvider>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Website Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/result/:id" element={<ResultPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Admin Login (Only Admin Auth — No customer login/registration) */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Dashboard Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverviewPage />} />
              <Route path="categories" element={<ManageCategoriesPage />} />
              <Route path="brands" element={<ManageBrandsPage />} />
              <Route path="products" element={<ManageProductsPage />} />
              <Route path="models" element={<ManageModelsPage />} />
              <Route path="variants" element={<ManageVariantsPage />} />
              <Route path="pricing" element={<ManagePricingPage />} />
              <Route path="depreciation" element={<DepreciationRulesPage />} />
              <Route path="valuations" element={<ValuationHistoryPage />} />
              <Route path="enquiries" element={<CustomerEnquiriesPage />} />
              <Route path="reports" element={<ReportsAnalyticsPage />} />
              <Route path="settings" element={<WebsiteSettingsPage />} />
              <Route path="change-password" element={<ChangePasswordPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AppDataProvider>
  )
}
