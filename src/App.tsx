import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FuturisticNav } from './components/ui/futuristic-nav';
import { ExpandingSearchDock } from './components/ui/expanding-search-dock';
import { DockNav } from './components/ui/dock-nav';
import { Footer } from './components/ui/footer';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import DetailPage from './pages/DetailPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-black text-white w-full max-w-full overflow-x-hidden">
          <ExpandingSearchDock />
          <main className="w-full max-w-full overflow-x-hidden pb-24 md:pb-32">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/detail/:type/:id" element={<DetailPage />} />
            </Routes>
            <Footer />
          </main>
          <DockNav />
          <FuturisticNav />
        </div>
      </Router>
    </QueryClientProvider>
  );
}
