export const mockStats = {
  totalApis: 24,
  activeEndpoints: 156,
  requestsPerMinute: 1247,
  systemStatus: "Operational" as const,
};

export const features = [
  {
    id: 1,
    title: "Centralized API Management",
    description: "Manage all your APIs from a single, unified dashboard. Configure, monitor, and control every aspect of your API ecosystem.",
    icon: "server" as const,
  },
  {
    id: 2,
    title: "No-Code Endpoint Creation",
    description: "Create and configure API endpoints without writing a single line of code. Visual interface for rapid development.",
    icon: "code" as const,
  },
  {
    id: 3,
    title: "Dynamic Routing & Deployment",
    description: "Intelligent routing with automatic load balancing. Deploy updates with zero downtime and instant rollback capabilities.",
    icon: "route" as const,
  },
  {
    id: 4,
    title: "Control Plane / Data Plane Separation",
    description: "Enterprise architecture with clear separation between configuration management and request processing for maximum reliability.",
    icon: "layers" as const,
  },
  {
    id: 5,
    title: "Monitoring & Logging",
    description: "Real-time insights into API performance. Comprehensive logging and analytics to understand traffic patterns.",
    icon: "activity" as const,
  },
  {
    id: 6,
    title: "Security & Reliability",
    description: "Enterprise-grade security with authentication, rate limiting, and DDoS protection. Built for 99.99% uptime.",
    icon: "shield" as const,
  },
];

export const controlPlaneComponents = [
  {
    id: 1,
    title: "Configuration Management",
    description: "Centralized configuration for all API settings and policies",
    icon: "settings" as const,
  },
  {
    id: 2,
    title: "API Definitions",
    description: "Define API schemas, versions, and documentation",
    icon: "file-text" as const,
  },
  {
    id: 3,
    title: "Authentication Policies",
    description: "Manage auth methods, API keys, and access control",
    icon: "key" as const,
  },
];

export const dataPlaneComponents = [
  {
    id: 1,
    title: "Request Routing",
    description: "Intelligent routing based on rules and conditions",
    icon: "arrow-right" as const,
  },
  {
    id: 2,
    title: "Runtime Execution",
    description: "High-performance request processing engine",
    icon: "zap" as const,
  },
  {
    id: 3,
    title: "High Performance Processing",
    description: "Optimized for low latency and high throughput",
    icon: "rocket" as const,
  },
];

export const navItems = [
  { id: "overview", label: "Overview", icon: "layout-dashboard" as const },
  { id: "apis", label: "APIs", icon: "server" as const },
  { id: "endpoints", label: "Endpoints", icon: "link" as const },
  { id: "traffic", label: "Traffic", icon: "activity" as const },
  { id: "logs", label: "Logs", icon: "file-text" as const },
  { id: "settings", label: "Settings", icon: "settings" as const },
];
