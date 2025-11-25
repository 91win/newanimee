import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AnimeDetail from "./pages/AnimeDetail";
import WatchPage from "./pages/WatchPage";
import GenrePage from "./pages/GenrePage";
import AllMovies from "./pages/AllMovies";
import AllTv from "./pages/AllTv";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/browse/movies" element={<AllMovies />} />
          <Route path="/browse/tv" element={<AllTv />} />
          <Route path="/anime/:id" element={<AnimeDetail />} />
          <Route path="/anime/:id/:type" element={<AnimeDetail />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="/genre/:genreId" element={<GenrePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
