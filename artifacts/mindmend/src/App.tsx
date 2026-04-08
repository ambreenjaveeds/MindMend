import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Home } from "@/pages/Home";
import { MoodCheck } from "@/pages/MoodCheck";
import { TherapeuticFlow } from "@/pages/TherapeuticFlow";
import { Toolkit } from "@/pages/Toolkit";
import { CrisisSafe } from "@/pages/CrisisSafe";
import { About } from "@/pages/About";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/mood" component={MoodCheck} />
        <Route path="/flow" component={TherapeuticFlow} />
        <Route path="/toolkit" component={Toolkit} />
        <Route path="/crisis-safe" component={CrisisSafe} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
