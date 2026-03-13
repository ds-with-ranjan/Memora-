import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Heart,
  LayoutDashboard,
  Phone,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: LayoutDashboard,
    title: "Daily Dashboard",
    description:
      "See everything that matters at a glance — reminders, medicines, and notes in one place.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Bell,
    title: "Reminders",
    description:
      "Never miss an important appointment, task, or daily habit with easy-to-set reminders.",
    color: "bg-accent/40 text-accent-foreground",
  },
  {
    icon: Pill,
    title: "Medicine Tracker",
    description:
      "Keep track of all your medications, dosages, and mark them as taken each day.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Phone,
    title: "Emergency Contacts",
    description:
      "Your most important people, one tap away. Call family or caregivers instantly.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: BookOpen,
    title: "Memory Notes",
    description:
      "Capture precious memories, thoughts, and moments you want to hold onto.",
    color: "bg-success/15 text-success",
  },
];

interface HomePageProps {
  /** When true, shows sign-in button; when false, shows nav links */
  isPreAuth?: boolean;
}

export function HomePage({ isPreAuth = false }: HomePageProps) {
  const { login, isLoggingIn, isInitializing } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-background" data-ocid="home.page">
      {/* Background atmosphere */}
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-[350px] h-[350px] rounded-full bg-secondary/40 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto px-5 py-10 lg:py-16">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          {/* Logo mark */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-primary shadow-warm mb-6">
            <Heart
              className="w-12 h-12 text-primary-foreground"
              fill="currentColor"
            />
          </div>

          <h1 className="font-display text-6xl lg:text-7xl font-bold text-foreground mb-4">
            Memora
          </h1>

          <p className="text-2xl lg:text-3xl text-muted-foreground font-body mb-6">
            Your daily memory companion
          </p>

          <p className="text-xl text-foreground/80 max-w-xl mx-auto leading-relaxed">
            A gentle, easy-to-use app designed for seniors — keeping track of
            medicines, reminders, emergency contacts, and cherished memories.
          </p>

          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 mt-6 bg-success/15 text-foreground px-5 py-2 rounded-full text-lg font-semibold">
            <ShieldCheck className="w-5 h-5 text-success" />
            Private &amp; secure — your data stays yours
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          {isPreAuth ? (
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="h-16 px-10 text-2xl font-bold rounded-2xl shadow-warm w-full sm:w-auto"
              data-ocid="home.get_started_button"
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-3">
                  <span className="animate-spin">⟳</span> Signing in...
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6" />
                  Get Started
                </span>
              )}
            </Button>
          ) : (
            <Link to="/" className="w-full sm:w-auto">
              <Button
                className="h-16 px-10 text-2xl font-bold rounded-2xl shadow-warm w-full"
                data-ocid="home.get_started_button"
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard className="w-6 h-6" />
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Button>
            </Link>
          )}
        </motion.section>

        {/* Feature highlights */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          aria-label="Features"
        >
          <h2 className="font-display text-3xl font-bold text-foreground text-center mb-8">
            Everything you need, simply
          </h2>

          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.35 }}
                  className="flex items-start gap-5 bg-card rounded-2xl shadow-card p-6"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${feature.color}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Bottom CTA repeat */}
        {isPreAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              variant="outline"
              className="h-14 px-8 text-xl rounded-2xl w-full sm:w-auto"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Sign In to Begin
            </Button>
            <p className="text-lg text-muted-foreground mt-4">
              Free to use — no credit card needed
            </p>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-base text-muted-foreground border-t border-border pt-8">
          © {new Date().getFullYear()}. Built with{" "}
          <Heart className="inline w-4 h-4 text-destructive fill-current" />{" "}
          using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
