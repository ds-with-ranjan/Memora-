import { Badge } from "@/components/ui/badge";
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
import { CheckCircle, Loader2, Pill, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddMedicine,
  useMarkMedicineTaken,
  useMedicines,
} from "../hooks/useQueries";

function formatLastTaken(lastTaken?: bigint): string {
  if (!lastTaken) return "Not taken yet";
  const ms = Number(lastTaken) / 1_000_000;
  const date = new Date(ms);
  return `Last taken: ${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at ${date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
}

export function Medicines() {
  const { data: medicines = [], isLoading } = useMedicines();
  const addMedicine = useAddMedicine();
  const markTaken = useMarkMedicineTaken();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");

  const handleAdd = async () => {
    if (!name.trim() || !dosage.trim() || !frequency.trim()) return;
    await addMedicine.mutateAsync({
      name: name.trim(),
      dosage: dosage.trim(),
      frequency: frequency.trim(),
    });
    toast.success("Medicine added!");
    setName("");
    setDosage("");
    setFrequency("");
    setOpen(false);
  };

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto" data-ocid="medicines.page">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-accent/40 flex items-center justify-center">
            <Pill className="w-7 h-7 text-accent-foreground" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Medicines
          </h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="h-14 px-6 text-xl rounded-2xl shadow-warm"
              data-ocid="medicine.add_button"
            >
              <Plus className="w-6 h-6 mr-2" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm" data-ocid="medicine.dialog">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display">
                Add Medicine
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-5 pt-2">
              <div>
                <Label className="text-lg mb-2 block">Medicine Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aspirin"
                  className="text-xl h-14"
                  data-ocid="medicine.input"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Dosage</Label>
                <Input
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  placeholder="e.g. 100mg"
                  className="text-xl h-14"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Frequency</Label>
                <Input
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  placeholder="e.g. Once daily"
                  className="text-xl h-14"
                />
              </div>
              <Button
                onClick={handleAdd}
                disabled={
                  addMedicine.isPending ||
                  !name.trim() ||
                  !dosage.trim() ||
                  !frequency.trim()
                }
                className="w-full h-14 text-xl"
                data-ocid="medicine.submit_button"
              >
                {addMedicine.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Adding...
                  </>
                ) : (
                  "Add Medicine"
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
          data-ocid="medicine.loading_state"
        >
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && medicines.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          data-ocid="medicine.empty_state"
        >
          <div className="w-24 h-24 rounded-3xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
            <Pill className="w-12 h-12 text-accent-foreground/50" />
          </div>
          <p className="text-2xl text-muted-foreground">No medicines added</p>
          <p className="text-xl text-muted-foreground mt-2">
            Tap "Add" to track your medicines!
          </p>
        </motion.div>
      )}

      {/* Medicine list */}
      <AnimatePresence>
        <div className="space-y-4">
          {medicines.map((medicine, index) => (
            <motion.div
              key={medicine.id.toString()}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ delay: index * 0.06 }}
              data-ocid={`medicine.item.${index + 1}`}
            >
              <Card className="shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-2xl font-bold text-foreground">
                          {medicine.name}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="text-base px-3 py-1"
                        >
                          {medicine.dosage}
                        </Badge>
                      </div>
                      <p className="text-lg text-muted-foreground mt-1">
                        {medicine.frequency}
                      </p>
                      <p className="text-base text-muted-foreground mt-1">
                        {formatLastTaken(medicine.lastTaken)}
                      </p>
                    </div>
                    <Button
                      onClick={() => {
                        markTaken.mutate(medicine.id, {
                          onSuccess: () =>
                            toast.success(`${medicine.name} marked as taken!`),
                        });
                      }}
                      disabled={markTaken.isPending}
                      className="h-14 px-5 text-lg rounded-xl flex-shrink-0 bg-success text-success-foreground hover:bg-success/90"
                      data-ocid={`medicine.taken_button.${index + 1}`}
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Taken
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}
