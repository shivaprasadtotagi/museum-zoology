import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { MuseumLayout } from './layouts/MuseumLayout';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { AllSpecimensPage } from './pages/AllSpecimensPage';
import { SpecimenDetailPage } from './pages/SpecimenDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { InventoryPage } from './pages/InventoryPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route element={<MuseumLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route
                path="/collections/:categorySlug"
                element={<CollectionsPage />}
              />
              <Route path="/specimens" element={<AllSpecimensPage />} />
              <Route path="/specimens/:slug" element={<SpecimenDetailPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Route>
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
