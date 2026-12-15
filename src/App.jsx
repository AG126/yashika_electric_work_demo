import { Routes, Route } from 'react-router-dom'
import PublicLayout from './components/PublicLayout.jsx'
import Home from './pages/Home.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import VideosPage from './pages/VideosPage.jsx'
import WorkPage from './pages/WorkPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import QuotePage from './pages/QuotePage.jsx'
import NotFound from './pages/NotFound.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import RequireAuth from './admin/RequireAuth.jsx'
import Dashboard from './admin/Dashboard.jsx'
import Enquiries from './admin/Enquiries.jsx'
import Projects from './admin/Projects.jsx'
import Manpower from './admin/Manpower.jsx'
import Payments from './admin/Payments.jsx'
import Quotation from './admin/Quotation.jsx'
import Gallery from './admin/Gallery.jsx'
import SiteEditor from './admin/SiteEditor.jsx'
import PageTransition from './components/PageTransition.jsx'
import AuthTransition from './components/AuthTransition.jsx'

export default function App() {
  return (
    <>
      <PageTransition />
      <AuthTransition />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="quote" element={<QuotePage />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route
          path="admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="projects" element={<Projects />} />
          <Route path="manpower" element={<Manpower />} />
          <Route path="payments" element={<Payments />} />
          <Route path="quotation" element={<Quotation />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="site" element={<SiteEditor />} />
        </Route>
      </Routes>
    </>
  )
}
