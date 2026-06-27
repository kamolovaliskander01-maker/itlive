import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Welcome from './pages/Welcome';
import RoyxatdanOtish from './pages/RoyxatdanOtish';
import Home from './pages/Home';
import CoursePage from './pages/CoursePage';
import LessonPage from './pages/LessonPage';
import TestPage from './pages/TestPage';

function getUser() {
  const data = localStorage.getItem('itlive_user');
  return data ? JSON.parse(data) : null;
}

function ProtectedRoute({ children }) {
  const user = getUser();
  if (!user) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  const user = getUser(); 

  return (
    <BrowserRouter>
      <div className="app">
        {user && <Header />}
        <Routes>
          <Route path="/" element={user ? <Navigate to="/home" replace /> : <Welcome />} />
          <Route path="/royxatdan-otish" element={user ? <Navigate to="/home" replace /> : <RoyxatdanOtish />} />
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/kurs/:courseId" element={<ProtectedRoute><CoursePage /></ProtectedRoute>} />
          <Route path="/kurs/:courseId/dars/:lessonId" element={<ProtectedRoute><LessonPage /></ProtectedRoute>} />
          <Route path="/kurs/:courseId/dars/:lessonId/test" element={<ProtectedRoute><TestPage /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
