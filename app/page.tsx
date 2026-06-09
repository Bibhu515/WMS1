import Link from "next/link"
import {
  Leaf,
  FileText,
  Search,
  CheckCircle2,
  BarChart3,
  Clock,
  MapPin,
  Users,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"

const stats = [
  { label: "Issues Resolved", value: "500+", icon: CheckCircle2 },
  { label: "Avg Response Time", value: "24hr", icon: Clock },
  { label: "Areas Covered", value: "50+", icon: MapPin },
  { label: "Active Citizens", value: "1,200+", icon: Users },
]

const steps = [
  {
    icon: FileText,
    title: "Submit a Report",
    description:
      "Describe the environmental issue you have observed, provide the location, and submit your complaint in seconds.",
  },
  {
    icon: Search,
    title: "Track Progress",
    description:
      "Use your unique complaint ID to follow along as local authorities review and address your report.",
  },
  {
    icon: CheckCircle2,
    title: "Issue Resolved",
    description:
      "Receive updates as the issue moves from pending to in-progress and finally to resolved.",
  },
]

const features = [
  {
    icon: Search,
    title: "Real-Time Tracking",
    description: "Monitor your complaint status with a unique tracking ID and live status updates.",
  },
  {
    icon: FileText,
    title: "Easy Reporting",
    description: "Submit complaints in under a minute with our streamlined and accessible form.",
  },
  {
    icon: BarChart3,
    title: "Admin Dashboard",
    description: "Centralized dashboard for authorities to manage, filter, and resolve all complaints.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description: "Join citizens making a difference by reporting issues and holding authorities accountable.",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary px-4 py-20 lg:px-8 lg:py-32">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary-foreground" />
            <div className="absolute -bottom-10 right-10 h-96 w-96 rounded-full bg-primary-foreground" />
          </div>
          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
              <Leaf className="h-4 w-4" />
              <span>Environmental Waste Management Platform</span>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Report. Track. Resolve.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-primary-foreground/80 leading-relaxed">
              EcoCycle connects citizens with local authorities to address
              environmental waste issues. Report problems in your community and
              track their resolution in real time.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="w-full sm:w-auto"
              >
                <Link href="/submit">
                  Submit a Complaint
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
              >
                <Link href="/track">Track Your Complaint</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="border-b border-border bg-card px-4 py-10 lg:px-8">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="px-4 py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-balance text-3xl font-bold text-foreground">
                How It Works
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-pretty text-muted-foreground leading-relaxed">
                Three simple steps to report and resolve environmental issues in
                your area.
              </p>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="relative flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <span className="mt-1 text-xs font-bold text-primary">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-secondary/50 px-4 py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-balance text-3xl font-bold text-foreground">
                Platform Features
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-pretty text-muted-foreground leading-relaxed">
                Everything you need to report, manage, and resolve waste
                management issues.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-primary p-10 text-center lg:p-16">
            <h2 className="text-balance text-2xl font-bold text-primary-foreground lg:text-3xl">
              Ready to Make a Difference?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-primary-foreground/80 leading-relaxed">
              Start reporting environmental issues in your community today.
              Together, we can build a cleaner, healthier environment for
              everyone.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/submit">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-4 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Leaf className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">EcoCycle</span>
          </div>
          <nav className="flex gap-6" aria-label="Footer navigation">
            <Link href="/submit" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Submit
            </Link>
            <Link href="/track" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Track
            </Link>
            <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Admin
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            {'2026 EcoCycle. All rights reserved.'}
          </p>
        </div>
      </footer>
    </div>
  )
}
