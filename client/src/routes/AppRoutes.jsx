import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import AdminLayout from "../pages/admin/AdminLayout";

const HomePage = lazy(() => import("../pages/public/HomePage"));
const AboutPage = lazy(() => import("../pages/public/AboutPage"));
const ProjectsPage = lazy(() => import("../pages/public/ProjectsPage"));
const ProjectDetailPage = lazy(
  () => import("../pages/public/ProjectDetailPage"),
);
const BlogPage = lazy(() => import("../pages/public/BlogPage"));
const ContactPage = lazy(() => import("../pages/public/ContactPage"));
const NotFoundPage = lazy(() => import("../pages/public/NotFoundPage"));
const AdminDashboardPage = lazy(
  () => import("../pages/admin/AdminDashboardPage"),
);
const LoginPage = lazy(() => import("../pages/admin/LoginPage"));
const AdminProjectsPage = lazy(() => import("../pages/admin/ProjectsPage"));
const CreateProjectPage = lazy(
  () => import("../pages/admin/CreateProjectPage"),
);
const EditProjectPage = lazy(() => import("../pages/admin/EditProjectPage"));
const AdminBlogsPage = lazy(() => import("../pages/admin/BlogsPage"));
const AdminSkillsPage = lazy(() => import("../pages/admin/SkillsPage"));
const AdminExperiencePage = lazy(() => import("../pages/admin/ExperiencePage"));
const AdminSettingsPage = lazy(() => import("../pages/admin/SettingsPage"));
const AdminProfilePage = lazy(() => import("../pages/admin/ProfilePage"));

function PublicLayout() {
  return (
    <MainLayout>
      <Suspense
        fallback={
          <div className="py-10 text-center text-slate-400">Loading...</div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />

          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/admin/login"
        element={
          <Suspense
            fallback={
              <div className="py-10 text-center text-slate-400">Loading...</div>
            }
          >
            <LoginPage />
          </Suspense>
        }
      />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminDashboardPage />
              </Suspense>
            }
          />
          <Route
            path="projects"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminProjectsPage />
              </Suspense>
            }
          />
          <Route
            path="projects/create"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <CreateProjectPage />
              </Suspense>
            }
          />
          <Route
            path="projects/:id/edit"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <EditProjectPage />
              </Suspense>
            }
          />
          <Route
            path="blogs"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminBlogsPage />
              </Suspense>
            }
          />
          <Route
            path="journey"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminExperiencePage />
              </Suspense>
            }
          />
          <Route
            path="skills"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminSkillsPage />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminSettingsPage />
              </Suspense>
            }
          />
          <Route
            path="profile"
            element={
              <Suspense
                fallback={
                  <div className="py-10 text-center text-slate-400">
                    Loading...
                  </div>
                }
              >
                <AdminProfilePage />
              </Suspense>
            }
          />
        </Route>
      </Route>
      <Route path="/*" element={<PublicLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
