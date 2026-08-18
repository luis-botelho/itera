import { Route, Routes } from 'react-router-dom';
import { PathPage } from '../pages/Path/PathPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PathPage />} />
    </Routes>
  );
}

