import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import Recursos from "./pages/Recursos";
import AutomacaoPythonIA from "./pages/AutomacaoPythonIA";
import Precos from "./pages/Precos";
import Contato from "./pages/Contato";
import Empresa from "./pages/Empresa";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/recursos" element={<Recursos />} />
              <Route path="/automacao-python-ia" element={<AutomacaoPythonIA />} />
              <Route path="/precos" element={<Precos />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/empresa" element={<Empresa />} />
              <Route path="/politica-privacidade" element={<PoliticaPrivacidade />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
