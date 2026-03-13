import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function LoginPage() {
  const { login, isLoggingIn, isInitializing } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/30 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Logo area */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-primary shadow-warm mb-6">
            <Heart
              className="w-12 h-12 text-primary-foreground"
              fill="currentColor"
            />
          </div>
          <h1 className="font-display text-5xl font-bold text-foreground mb-3">
            Memora
          </h1>
          <p className="text-2xl text-muted-foreground font-body">
            Your gentle memory companion
          </p>
        </div>

        {/* Feature highlights */}
        <div className="bg-card rounded-2xl shadow-card p-6 mb-8 space-y-4">
          {[
            { icon: "🔔", text: "Daily reminders & medicine tracking" },
            { icon: "📝", text: "Memory notes to cherish moments" },
            { icon: "📞", text: "Emergency contacts, one tap away" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-4">
              <span className="text-3xl">{item.icon}</span>
              <span className="text-xl text-foreground">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Login button */}
        <Button
          onClick={login}
          disabled={isLoggingIn || isInitializing}
          className="w-full h-16 text-2xl font-bold rounded-2xl shadow-warm"
          data-ocid="login.primary_button"
        >
          {isLoggingIn ? (
            <span className="flex items-center gap-3">
              <span className="animate-spin">⟳</span> Signing in...
            </span>
          ) : isInitializing ? (
            "Loading..."
          ) : (
            <span className="flex items-center gap-3">
              <Sparkles className="w-6 h-6" /> Sign In to Continue
            </span>
          )}
        </Button>

        <p className="text-center text-lg text-muted-foreground mt-6">
          Safe & secure — your data stays private
        </p>
      </motion.div>

      {/* Footer */}
      <footer className="mt-auto pt-8 text-center text-base text-muted-foreground">
        © {new Date().getFullYear()}. Built with{" "}
        <Heart className="inline w-4 h-4 text-destructive fill-current" /> using{" "}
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
  );
}
