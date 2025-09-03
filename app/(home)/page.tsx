import Link from 'next/link';
import { ChevronRight, Sparkles, Code, Book, Palette, Users, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-8 py-24 sm:py-32 bg-gradient-to-b from-background via-background to-muted/30 dark:to-muted/10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              AI Product UX Patterns
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent"> Collection</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
              An opensource collection of popular UX patterns for AI products. 
              Designed to support builders in creating intuitive and effective user experiences in AI-driven applications.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/docs"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary inline-flex items-center gap-2"
              >
                Get Started
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com/UsageHQ/ai-ux"
                target="_blank"
                className="text-sm font-semibold leading-6 text-foreground hover:text-primary inline-flex items-center gap-2"
              >
                View on GitHub
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">Comprehensive Patterns</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need for AI UX design
            </p>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Navigate the complexities of AI UX design with our curated patterns, supporting you in building applications 
              that are both powerful and user-friendly.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  Getting Context
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">
                    Set the stage for understanding user needs and intent with patterns for input collection and context building.
                  </p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  Intermediary Processing
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">
                    Keep users engaged as the AI analyzes and processes data with progress indicators and interactive feedback.
                  </p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Palette className="h-5 w-5 text-primary" />
                  </div>
                  Presenting Results
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">
                    Focus on how best to present AI-generated insights with streaming, structured data, and interactive UIs.
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Supporting Flows Section */}
      <section className="py-24 sm:py-32 bg-muted/20 dark:bg-muted/5 border-y border-border/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Supportive Flows for Scaling
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Beyond the primary AI interaction sequence, we provide key supportive flows that are vital in scaling 
              and enhancing AI-powered products.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
              <Link href="/docs/version-control" className="block">
                <div className="rounded-lg border border-border/20 bg-card shadow-sm hover:shadow-md transition-shadow p-6 h-full">
                  <h3 className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                    <div className="rounded-md bg-primary/10 p-1.5">
                      <Code className="h-4 w-4 text-primary" />
                    </div>
                    Version Control
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Empower users to manage their interaction history with AI, review and revert to previous states, 
                    and select preferred outcomes from past iterations.
                  </p>
                </div>
              </Link>
              <Link href="/docs/monetization" className="block">
                <div className="rounded-lg border border-border/20 bg-card shadow-sm hover:shadow-md transition-shadow p-6 h-full">
                  <h3 className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                    <div className="rounded-md bg-primary/10 p-1.5">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    Monetization
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Transform AI technology into a viable business model with integrated monetization strategies 
                    aligning capabilities with revenue generation.
                  </p>
                </div>
              </Link>
              <Link href="/docs/usage-control" className="block">
                <div className="rounded-lg border border-border/20 bg-card shadow-sm hover:shadow-md transition-shadow p-6 h-full">
                  <h3 className="text-lg font-semibold text-card-foreground flex items-center gap-2">
                    <div className="rounded-md bg-primary/10 p-1.5">
                      <Book className="h-4 w-4 text-primary" />
                    </div>
                    Usage Control
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Oversee the deployment of your AI solutions, ensuring proper usage, managing load, 
                    and maintaining optimal experience across interactions.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Start Building Better AI Experiences
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Join the community of builders creating intuitive and effective AI-powered applications.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/docs"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 inline-flex items-center gap-2"
              >
                Explore Documentation
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}