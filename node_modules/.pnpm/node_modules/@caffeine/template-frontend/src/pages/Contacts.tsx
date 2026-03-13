import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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
import { Loader2, Phone, Plus, Trash2, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddContact,
  useContacts,
  useDeleteContact,
} from "../hooks/useQueries";

export function Contacts() {
  const { data: contacts = [], isLoading } = useContacts();
  const addContact = useAddContact();
  const deleteContact = useDeleteContact();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [phone, setPhone] = useState("");

  const handleAdd = async () => {
    if (!name.trim() || !relationship.trim() || !phone.trim()) return;
    await addContact.mutateAsync({
      name: name.trim(),
      relationship: relationship.trim(),
      phone: phone.trim(),
    });
    toast.success("Contact added!");
    setName("");
    setRelationship("");
    setPhone("");
    setOpen(false);
  };

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto" data-ocid="contacts.page">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
            <Phone className="w-7 h-7 text-destructive" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Contacts
          </h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="h-14 px-6 text-xl rounded-2xl shadow-warm"
              data-ocid="contact.add_button"
            >
              <Plus className="w-6 h-6 mr-2" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm" data-ocid="contact.dialog">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display">
                Add Emergency Contact
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-5 pt-2">
              <div>
                <Label className="text-lg mb-2 block">Full Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Johnson"
                  className="text-xl h-14"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Relationship</Label>
                <Input
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="e.g. Daughter"
                  className="text-xl h-14"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Phone Number</Label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 555 012 3456"
                  className="text-xl h-14"
                />
              </div>
              <Button
                onClick={handleAdd}
                disabled={
                  addContact.isPending ||
                  !name.trim() ||
                  !relationship.trim() ||
                  !phone.trim()
                }
                className="w-full h-14 text-xl"
                data-ocid="contact.submit_button"
              >
                {addContact.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Adding...
                  </>
                ) : (
                  "Add Contact"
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
          data-ocid="contact.loading_state"
        >
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && contacts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          data-ocid="contact.empty_state"
        >
          <div className="w-24 h-24 rounded-3xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <Phone className="w-12 h-12 text-destructive/40" />
          </div>
          <p className="text-2xl text-muted-foreground">
            No emergency contacts yet
          </p>
          <p className="text-xl text-muted-foreground mt-2">
            Add someone you can call in an emergency.
          </p>
        </motion.div>
      )}

      {/* Contact list */}
      <AnimatePresence>
        <div className="space-y-4">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.id.toString()}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.06 }}
              data-ocid={`contact.item.${index + 1}`}
            >
              <Card className="shadow-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-5">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <UserRound className="w-8 h-8 text-primary" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xl font-bold text-foreground truncate">
                        {contact.name}
                      </p>
                      <p className="text-lg text-muted-foreground">
                        {contact.relationship}
                      </p>
                      <p className="text-base text-muted-foreground">
                        {contact.phone}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex border-t border-border">
                    <a
                      href={`tel:${contact.phone}`}
                      className="flex-1 flex items-center justify-center gap-3 py-4 text-xl font-bold text-success-foreground bg-success hover:bg-success/90 transition-colors"
                      data-ocid={`contact.call_button.${index + 1}`}
                    >
                      <Phone className="w-6 h-6" fill="currentColor" />
                      Call
                    </a>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="flex items-center justify-center gap-2 px-6 py-4 text-lg font-semibold text-destructive hover:bg-destructive/10 transition-colors border-l border-border"
                          data-ocid={`contact.delete_button.${index + 1}`}
                        >
                          <Trash2 className="w-5 h-5" />
                          Remove
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent data-ocid="contact.dialog">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-2xl">
                            Remove Contact?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-lg">
                            Remove <strong>{contact.name}</strong> from your
                            emergency contacts?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel
                            className="h-14 text-xl"
                            data-ocid="contact.cancel_button"
                          >
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              deleteContact.mutate(contact.id, {
                                onSuccess: () =>
                                  toast.success("Contact removed."),
                              });
                            }}
                            className="h-14 text-xl bg-destructive hover:bg-destructive/90"
                            data-ocid="contact.confirm_button"
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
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
