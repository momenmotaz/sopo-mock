import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/theme-toggle";
import { navItems } from "@/lib/mock-data";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  Server,
  Link as LinkIcon,
  Activity,
  FileText,
  Settings,
  LayoutDashboard,
  ArrowUp,
  CheckCircle,
  Home,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { queryClient } from "@/lib/queryClient";

interface Stats {
  totalApis: number;
  activeEndpoints: number;
  requestsPerMinute: number;
  systemStatus: string;
}

interface ActivityItem {
  time: string;
  action: string;
  type: string;
}

const navIcons = {
  "layout-dashboard": LayoutDashboard,
  server: Server,
  link: LinkIcon,
  activity: Activity,
  "file-text": FileText,
  settings: Settings,
};

const statIcons = {
  totalApis: Server,
  activeEndpoints: LinkIcon,
  requestsPerMinute: Activity,
  systemStatus: CheckCircle,
};

function AppSidebar({
  activeNav,
  setActiveNav,
}: {
  activeNav: string;
  setActiveNav: (id: string) => void;
}) {
  return (
    <Sidebar data-testid="sidebar">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 border-2 border-primary rounded-md flex items-center justify-center bg-background">
            <span className="text-[10px] font-bold text-primary">SOPO</span>
          </div>
          <span className="text-lg font-bold text-sidebar-foreground">Sopo</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = navIcons[item.icon];
                const isActive = activeNav === item.id;
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => setActiveNav(item.id)}
                      data-testid={`nav-${item.id}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start gap-3" data-testid="button-back-home">
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}

function StatCard({
  title,
  value,
  icon,
  trend,
}: {
  title: string;
  value: string | number;
  icon: keyof typeof statIcons;
  trend?: string;
}) {
  const Icon = statIcons[icon];
  return (
    <Card data-testid={`stat-${icon}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {trend && (
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp className="w-3 h-3 text-status-online" />
            <span className="text-xs text-status-online">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StatCardSkeleton() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-8 rounded-md" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-16 mb-2" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}

function DashboardContent({ activeNav }: { activeNav: string }) {
  const activeItem = navItems.find((item) => item.id === activeNav);

  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: activity, isLoading: activityLoading, error: activityError } = useQuery<ActivityItem[]>({
    queryKey: ["/api/activity"],
  });

  const handleRetryStats = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
  };

  const handleRetryActivity = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/activity"] });
  };

  if (activeNav === "overview") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your API gateway performance at a glance
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Key Metrics</h2>
          {statsError ? (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center justify-between gap-4" data-testid="error-stats">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                <p className="text-sm text-muted-foreground">Failed to load statistics</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleRetryStats} data-testid="button-retry-stats">
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {statsLoading ? (
                <>
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                </>
              ) : stats ? (
                <>
                  <StatCard
                    title="Total APIs"
                    value={stats.totalApis}
                    icon="totalApis"
                    trend="+12% from last month"
                  />
                  <StatCard
                    title="Active Endpoints"
                    value={stats.activeEndpoints}
                    icon="activeEndpoints"
                    trend="+8% from last month"
                  />
                  <StatCard
                    title="Requests / Min"
                    value={stats.requestsPerMinute.toLocaleString()}
                    icon="requestsPerMinute"
                    trend="+23% from last month"
                  />
                  <StatCard
                    title="System Status"
                    value={stats.systemStatus}
                    icon="systemStatus"
                  />
                </>
              ) : null}
            </div>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {activityError ? (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center justify-between gap-4" data-testid="error-activity">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                  <p className="text-sm text-muted-foreground">Failed to load recent activity</p>
                </div>
                <Button variant="outline" size="sm" onClick={handleRetryActivity} data-testid="button-retry-activity">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Retry
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {activityLoading ? (
                  <>
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                        <Skeleton className="w-2 h-2 rounded-full mt-2 shrink-0" />
                        <div className="flex-1">
                          <Skeleton className="h-4 w-3/4 mb-1" />
                          <Skeleton className="h-3 w-20" />
                        </div>
                      </div>
                    ))}
                  </>
                ) : activity ? (
                  activity.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-muted rounded-lg"
                      data-testid={`activity-${index}`}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground">{item.action}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                      </div>
                    </div>
                  ))
                ) : null}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{activeItem?.label}</h1>
        <p className="text-muted-foreground mt-1">
          Manage and configure your {activeItem?.label.toLowerCase()}
        </p>
      </div>

      <Card>
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            {activeItem && (() => {
              const Icon = navIcons[activeItem.icon];
              return <Icon className="w-8 h-8 text-muted-foreground" />;
            })()}
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {activeItem?.label} Section
          </h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            This is a mock placeholder for the {activeItem?.label} management interface.
            The full functionality would be implemented in a production environment.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("overview");

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar activeNav={activeNav} setActiveNav={setActiveNav} />

        <div className="flex flex-col flex-1 min-w-0">
          <header className="sticky top-0 z-30 h-16 bg-background/95 backdrop-blur border-b flex items-center justify-between gap-4 px-4 lg:px-8">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="hidden lg:block">
              <h2 className="text-sm font-medium text-muted-foreground">
                API Gateway Dashboard
              </h2>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 p-4 lg:p-8 overflow-auto">
            <DashboardContent activeNav={activeNav} />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
