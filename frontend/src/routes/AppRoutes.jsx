import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Bookmarks from "../pages/Bookmarks";

import DSA from "../pages/DSA";
import Aptitude from "../pages/Aptitude";
import CSFundamentals from "../pages/CSFundamentals";
import Companies from "../pages/Companies";
import TopicPage from "../pages/TopicPage";
import HR from "../pages/HR";
import HRAnswer from "../pages/HRAnswer";

import AdminDashboard from "../pages/AdminDashboard";
import AddQuestion from "../pages/AddQuestion";
import ManageQuestions from "../pages/ManageQuestions";
import ManageStudents from "../pages/ManageStudents";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Student Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookmarks"
          element={
            <ProtectedRoute>
              <Bookmarks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dsa"
          element={
            <ProtectedRoute>
              <DSA />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dsa/:slug"
          element={
            <ProtectedRoute>
              <TopicPage section="dsa" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/aptitude"
          element={
            <ProtectedRoute>
              <Aptitude />
            </ProtectedRoute>
          }
        />
        <Route
          path="/aptitude/:slug"
          element={
            <ProtectedRoute>
              <TopicPage section="aptitude" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cs-fundamentals"
          element={
            <ProtectedRoute>
              <CSFundamentals />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cs-fundamentals/:slug"
          element={
            <ProtectedRoute>
              <TopicPage section="cs" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/companies"
          element={
            <ProtectedRoute>
              <Companies />
            </ProtectedRoute>
          }
        />
        <Route
          path="/companies/:slug"
          element={
            <ProtectedRoute>
              <TopicPage section="company" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources"
          element={
            <ProtectedRoute>
              <TopicPage section="resources" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hr"
          element={
            <ProtectedRoute>
              <HR />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/:id"
          element={
            <ProtectedRoute>
              <HRAnswer />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/add-question"
          element={
            <AdminRoute>
              <AddQuestion />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/questions"
          element={
            <AdminRoute>
              <ManageQuestions />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/students"
          element={
            <AdminRoute>
              <ManageStudents />
            </AdminRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
