import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import { Bell, BookOpen, ChevronRight, Phone, Pill, User } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useMedicines,
  useNotes,
  useReminders,
  useSaveUserProfile,
  useUserProfile,
} from "../hooks/useQueries";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export function Dashboard() {
  const { data: reminders = [] } = useReminders();
  const { data: medicines = [] } = useMedicines();
  const { data: notes = [] } = useNotes();
  const { data: profile } = useUserProfile();
  const saveProfile = useSaveUserProfile();

  const [nameInput, setNameInput] = useState("");
  const [nameDialogOpen, setNameDialogOpen] = useState(false);

  const todayReminders = reminders.filter((r) => !r.isDone).length;
  const medicinesDue = medicines.length;
  const totalNotes = notes.length;

  const userName = profile?.name || "Friend";

  const handleSaveName = async () => {
    if (!nameInput.trim()) return;
    await saveProfile.mutateAsync({ name: nameInput.trim() });
    toast.success("Name saved!");
    setNameDialogOpen(false);
    setNameInput("");
  };

  const summaryCards = [
    {
      label: "Reminders Today",
      value: todayReminders,
      icon: Bell,
      color: "text-primary",
      bg: "bg-primary/10",
      path: "/reminders",
    },
    {
      label: "Medicines",
      value: medicinesDue,
      icon: Pill,
      color: "text-accent-foreground",
      bg: "bg-accent/40",
      path: "/medicines",
    },
    {
      label: "Memory Notes",
      value: totalNotes,
      icon: BookOpen,
      color: "text-success",
      bg: "bg-success/10",
      path: "/notes",
    },
  ];

  const quickActions = [
    { label: "View Reminders", path: "/reminders", icon: Bell },
    { label: "Track Medicines", path: "/medicines", icon: Pill },
    { label: "Emergency Contacts", path: "/contacts", icon: Phone },
    { label: "Memory Notes", path: "/notes", icon: BookOpen },
  ];

  return (
    <div className="p-5 lg:p-8 max-w-3xl mx-auto" data-ocid="dashboard.page">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl text-muted-foreground font-body">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mt-1">
              Hello, {userName}! 👋
            </h1>
          </div>
          <Dialog open={nameDialogOpen} onOpenChange={setNameDialogOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center hover:bg-accent/40 transition-colors"
                aria-label="Edit name"
                data-ocid="dashboard.edit_button"
              >
                <User className="w-7 h-7 text-foreground" />
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-sm" data-ocid="dashboard.dialog">
              <DialogHeader>
                <DialogTitle className="text-2xl font-display">
                  What's your name?
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label className="text-lg mb-2 block">Your Name</Label>
                  <Input
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Margaret"
                    className="text-xl h-14"
                    onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                    data-ocid="dashboard.input"
                  />
                </div>
                <Button
                  onClick={handleSaveName}
                  disabled={saveProfile.isPending}
                  className="w-full h-14 text-xl"
                  data-ocid="dashboard.save_button"
                >
                  {saveProfile.isPending ? "Saving..." : "Save Name"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.header>

      {/* Summary Cards */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-3 gap-4 mb-8"
        aria-label="Summary"
      >
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} variants={itemVariants}>
              <Link to={card.path} className="block">
                <Card className="shadow-card hover:shadow-warm transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${card.bg} mb-3`}
                    >
                      <Icon className={`w-6 h-6 ${card.color}`} />
                    </div>
                    <div className="text-4xl font-display font-bold text-foreground">
                      {card.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1 leading-tight">
                      {card.label}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.section>

      {/* Quick Actions */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="show"
        aria-label="Quick Actions"
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">
          Quick Actions
        </h2>
        <div className="space-y-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.div key={action.label} variants={itemVariants}>
                <Link to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full h-16 text-xl justify-between px-6 rounded-2xl shadow-xs hover:shadow-card transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <Icon className="w-7 h-7 text-primary" />
                      {action.label}
                    </div>
                    <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
