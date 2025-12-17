import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Footer } from "@/components/footer";
import { features, controlPlaneComponents, dataPlaneComponents } from "@/lib/mock-data";
import {
  Server,
  Code,
  Route,
  Layers,
  Activity,
  Shield,
  Settings,
  FileText,
  KeyRound,
  ArrowRight,
  Zap,
  Rocket,
} from "lucide-react";

const featureIcons = {
  server: Server,
  code: Code,
  route: Route,
  layers: Layers,
  activity: Activity,
  shield: Shield,
};

const componentIcons = {
  settings: Settings,
  "file-text": FileText,
  key: KeyRound,
  "arrow-right": ArrowRight,
  zap: Zap,
  rocket: Rocket,
};

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 border-2 border-primary rounded-lg flex items-center justify-center bg-background"
            data-testid="logo-placeholder"
          >
            <span className="text-xs font-bold text-primary">SOPO</span>
          </div>
          <span className="text-xl font-bold text-foreground">Sopo</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/dashboard">
            <Button data-testid="button-open-dashboard">Open Dashboard</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="py-20 md:py-28 px-4" data-testid="section-hero">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full mb-6">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-accent-foreground">
            No-Code API Gateway
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
          Sopo
        </h1>
        <p className="text-xl md:text-2xl text-primary font-semibold mb-4">
          The Solid Point in Your API System
        </p>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Sopo is a centralized, no-code API Gateway that empowers you to manage,
          route, and secure all your APIs from a single unified platform. Build
          faster, deploy smarter, scale effortlessly.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" data-testid="button-get-started">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" data-testid="button-learn-more">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-muted/50" data-testid="section-features">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage your API ecosystem with confidence
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = featureIcons[feature.icon];
            return (
              <Card
                key={feature.id}
                className="hover-elevate transition-all duration-150"
                data-testid={`card-feature-${feature.id}`}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className="py-20 px-4" data-testid="section-architecture">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Architecture Overview
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade architecture with clear separation of concerns
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card data-testid="card-control-plane">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Control Plane</h3>
              </div>
              <div className="space-y-4">
                {controlPlaneComponents.map((component) => {
                  const Icon = componentIcons[component.icon];
                  return (
                    <div
                      key={component.id}
                      className="flex items-start gap-3 p-3 bg-muted rounded-lg"
                      data-testid={`item-control-${component.id}`}
                    >
                      <div className="w-8 h-8 bg-background rounded-md flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground text-sm">
                          {component.title}
                        </h4>
                        <p className="text-muted-foreground text-xs mt-0.5">
                          {component.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-data-plane">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Data Plane</h3>
              </div>
              <div className="space-y-4">
                {dataPlaneComponents.map((component) => {
                  const Icon = componentIcons[component.icon];
                  return (
                    <div
                      key={component.id}
                      className="flex items-start gap-3 p-3 bg-muted rounded-lg"
                      data-testid={`item-data-${component.id}`}
                    >
                      <div className="w-8 h-8 bg-background rounded-md flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground text-sm">
                          {component.title}
                        </h4>
                        <p className="text-muted-foreground text-xs mt-0.5">
                          {component.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ArchitectureSection />
      </main>
      <Footer />
    </div>
  );
}
