import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { config } from "./lib/wagmi";
import Login from "./pages/Login";
import RoleSelection from "./pages/RoleSelection";
import PersonalInfo from "./pages/onboarding/PersonalInfo";
import MedicalInfo from "./pages/onboarding/MedicalInfo";
import EmergencyContacts from "./pages/onboarding/EmergencyContacts";
import Dashboard from "./pages/Dashboard";
import PlanTrip from "./pages/PlanTrip";
import Community from "./pages/Community";
import Safety from "./pages/Safety";
import Mesh from "./pages/Mesh";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import "@rainbow-me/rainbowkit/styles.css";

const queryClient = new QueryClient();

const App = () => (
  <WagmiProvider config={config}>
    <QueryClientProvider client={queryClient}>
      <RainbowKitProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/role-selection" element={<RoleSelection />} />
              <Route path="/onboarding/personal" element={<PersonalInfo />} />
              <Route path="/onboarding/medical" element={<MedicalInfo />} />
              <Route path="/onboarding/emergency" element={<EmergencyContacts />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/plan" element={<PlanTrip />} />
              <Route path="/community" element={<Community />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/mesh" element={<Mesh />} />
              <Route path="/chat" element={<Chat />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </RainbowKitProvider>
    </QueryClientProvider>
  </WagmiProvider>
);

export default App;
