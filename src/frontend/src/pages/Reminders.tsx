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
import { cn } from "@/lib/utils";
import { Bell, CheckCircle2, Circle, Loader2, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddReminder,
  useReminders,
  useToggleReminder,
} from "../hooks/useQueries";

export function Reminders() {
  const { data: reminders = [], isLoading } = useReminders();
  const addReminder = useAddReminder();
  const toggleReminder = useToggleReminder();

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const handleAdd = async () => {
    if (!title.trim() || !time) return;
    await addReminder.mutateAsync({ title: title.trim(), time });
    toast.success("Reminder added!");
    setTitle("");
    setTime("");
    setOpen(false);
  };

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto" data-ocid="reminders.page">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Bell className="w-7 h-7 text-primary" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Reminders
          </h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="h-14 px-6 text-xl rounded-2xl shadow-warm"
              data-ocid="reminder.add_button"
            >
              <Plus className="w-6 h-6 mr-2" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm" data-ocid="reminder.dialog">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display">
                Add Reminder
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-5 pt-2">
              <div>
                <Label className="text-lg mb-2 block">What to remember?</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Doctor appointment"
                  className="text-xl h-14"
                  data-ocid="reminder.input"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Time</Label>
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="text-xl h-14"
                />
              </div>
              <Button
                onClick={handleAdd}
                disabled={addReminder.isPending || !title.trim() || !time}
                className="w-full h-14 text-xl"
                data-ocid="reminder.submit_button"
              >
                {addReminder.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Adding...
                  </>
                ) : (
                  "Add Reminder"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Loading */}
      {isLoading && (
        <div
          className="flex items-center justify-center py-16"
          data-ocid="reminder.loading_state"
        >
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && reminders.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          data-ocid="reminder.empty_state"
        >
          <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-12 h-12 text-primary/50" />
          </div>
          <p className="text-2xl text-muted-foreground">No reminders yet</p>
          <p className="text-xl text-muted-foreground mt-2">
            Tap "Add" to create one!
          </p>
        </motion.div>
      )}

      {/* Reminder list */}
      <AnimatePresence>
        <div className="space-y-3">
          {reminders.map((reminder, index) => (
            <motion.div
              key={reminder.id.toString()}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ delay: index * 0.05 }}
              data-ocid={`reminder.item.${index + 1}`}
            >
              <Card
                className={cn(
                  "shadow-card transition-all",
                  reminder.isDone && "opacity-60",
                )}
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <button
                    type="button"
                    onClick={() => {
                      toggleReminder.mutate(reminder.id);
                    }}
                    className="flex-shrink-0 focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                    aria-label={
                      reminder.isDone ? "Mark as not done" : "Mark as done"
                    }
                    data-ocid={`reminder.toggle.${index + 1}`}
                  >
                    {reminder.isDone ? (
                      <CheckCircle2 className="w-9 h-9 text-primary" />
                    ) : (
                      <Circle className="w-9 h-9 text-muted-foreground" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "text-xl font-semibold",
                        reminder.isDone && "line-through text-muted-foreground",
                      )}
                    >
                      {reminder.title}
                    </p>
                    <p className="text-lg text-muted-foreground mt-0.5">
                      {reminder.time}
                    </p>
                  </div>
                  {reminder.isDone && (
                    <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Done
                    </span>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}
