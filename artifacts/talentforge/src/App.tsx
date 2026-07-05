import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster as RadixToaster } from "@/components/ui/toaster";
import { Toaster as HotToaster } from "react-hot-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import TalentHub from "@/pages/TalentHub";
import CandidateJourney from "@/pages/CandidateJourney";
import HirePipeline from "@/pages/HirePipeline";
import PayAnalytics from "@/pages/PayAnalytics";
import HiringFunnel from "@/pages/HiringFunnel";
import CredentialVerifier from "@/pages/CredentialVerifier";
import PostProject from "@/pages/PostProject";
import MessagesInbox from "@/pages/MessagesInbox";
import ComparePage from "@/pages/ComparePage";
import ShortlistsPage from "@/pages/ShortlistsPage";
import { Layout } from "@/components/layout/Layout";
import { CompareProvider } from "@/context/CompareContext";
import { ShortlistProvider } from "@/context/ShortlistContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ActivityProvider } from "@/context/ActivityContext";
import { StreakProvider } from "@/context/StreakContext";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={TalentHub} />
        <Route path="/candidate/:id" component={CandidateJourney} />
        <Route path="/pipeline" component={HirePipeline} />
        <Route path="/project/new" component={PostProject} />
        <Route path="/payments" component={PayAnalytics} />
        <Route path="/analytics/funnel" component={HiringFunnel} />
        <Route path="/verify/:hash" component={CredentialVerifier} />
        <Route path="/messages" component={MessagesInbox} />
        <Route path="/compare" component={ComparePage} />
        <Route path="/shortlists" component={ShortlistsPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <ShortlistProvider>
            <CompareProvider>
              <StreakProvider>
                <ActivityProvider>
                  <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                    <Router />
                  </WouterRouter>
                  <RadixToaster />
                  <HotToaster position="bottom-right" />
                </ActivityProvider>
              </StreakProvider>
            </CompareProvider>
          </ShortlistProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
