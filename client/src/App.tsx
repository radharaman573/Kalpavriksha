import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import NotFound from "@/pages/not-found";
import RoleSelector from "@/components/RoleSelector";
import MainDashboard from "@/components/MainDashboard";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";

function Router({ userRole, userName }: { userRole: string | null, userName: string }) {
  if (!userRole) {
    return <Route component={NotFound} />;
  }

  return (
    <Switch>
      <Route path="/" component={() => <MainDashboard userRole={userRole as any} userName={userName} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [currentUser, setCurrentUser] = useState<{
    role: 'student' | 'teacher' | 'parent' | 'principal' | null,
    name: string
  }>({ role: null, name: '' });
  
  const [showSidebar, setShowSidebar] = useState(false);

  const handleRoleSelect = (role: 'student' | 'teacher' | 'parent' | 'principal') => {
    // Mock user names for different roles
    const mockUsers = {
      student: "Alex Johnson",
      teacher: "Dr. Emily Chen", 
      parent: "Sarah Mitchell",
      principal: "Dr. Robert Williams"
    };
    
    setCurrentUser({ role, name: mockUsers[role] });
    setShowSidebar(true);
  };

  const handleBackToRoleSelection = () => {
    setCurrentUser({ role: null, name: '' });
    setShowSidebar(false);
  };

  // Show role selector if no user is selected
  if (!currentUser.role) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <RoleSelector onRoleSelect={handleRoleSelect} />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={sidebarStyle as React.CSSProperties}>
          <div className="flex h-screen w-full">
            {showSidebar && (
              <AppSidebar 
                userRole={currentUser.role}
                userName={currentUser.name}
                treeLevel={4}
                currentPoints={1247}
              />
            )}
            <div className="flex flex-col flex-1">
              {showSidebar && (
                <header className="flex items-center justify-between p-3 border-b bg-background/95 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleBackToRoleSelection}
                      data-testid="button-back-to-roles"
                      className="flex items-center gap-2"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back to Role Selection
                    </Button>
                    <div className="text-sm text-muted-foreground capitalize">
                      {currentUser.role} Portal
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ThemeToggle />
                  </div>
                </header>
              )}
              <main className="flex-1 overflow-y-auto">
                <Router userRole={currentUser.role} userName={currentUser.name} />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
