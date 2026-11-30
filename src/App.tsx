import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BeanLoader from "@/components/BeanLoader";
import ScrollToTop from "@/components/ScrollToTop";
import Seo from "@/components/Seo";
import Index from "./pages/Index";

// Home loads immediately; other pages are split out so the first visit is lighter.
const OurStory = lazy(() => import("./pages/OurStory"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Journal = lazy(() => import("./pages/Journal"));
const Article = lazy(() => import("./pages/Article"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Seo />
        <Suspense fallback={<BeanLoader fullScreen />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/story" element={<OurStory />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<Article />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/blog" element={<Navigate to="/journal" replace />} />
            {/* Common alternative URLs people type or old links use */}
            <Route path="/our-story" element={<Navigate to="/story" replace />} />
            <Route path="/about" element={<Navigate to="/story" replace />} />
            <Route path="/coffee" element={<Navigate to="/shop" replace />} />
            <Route path="/products" element={<Navigate to="/shop" replace />} />
            <Route path="/wholesale" element={<Navigate to="/contact" replace />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
