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
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Loader2, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddNote, useDeleteNote, useNotes } from "../hooks/useQueries";

function formatNoteDate(createdAt: bigint): string {
  const ms = Number(createdAt) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function Notes() {
  const { data: notes = [], isLoading } = useNotes();
  const addNote = useAddNote();
  const deleteNote = useDeleteNote();

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = async () => {
    if (!title.trim() || !content.trim()) return;
    await addNote.mutateAsync({ title: title.trim(), content: content.trim() });
    toast.success("Note saved!");
    setTitle("");
    setContent("");
    setOpen(false);
  };

  return (
    <div className="p-5 lg:p-8 max-w-2xl mx-auto" data-ocid="notes.page">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-success/15 flex items-center justify-center">
            <BookOpen className="w-7 h-7 text-success" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Memory Notes
          </h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="h-14 px-6 text-xl rounded-2xl shadow-warm"
              data-ocid="note.add_button"
            >
              <Plus className="w-6 h-6 mr-2" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm" data-ocid="note.dialog">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display">
                Write a Memory Note
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-5 pt-2">
              <div>
                <Label className="text-lg mb-2 block">Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Garden visit with Emily"
                  className="text-xl h-14"
                  data-ocid="note.input"
                />
              </div>
              <div>
                <Label className="text-lg mb-2 block">Your Note</Label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write down your memory or thought here..."
                  className="text-xl min-h-32 resize-none"
                  data-ocid="note.textarea"
                />
              </div>
              <Button
                onClick={handleAdd}
                disabled={addNote.isPending || !title.trim() || !content.trim()}
                className="w-full h-14 text-xl"
                data-ocid="note.submit_button"
              >
                {addNote.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Saving...
                  </>
                ) : (
                  "Save Note"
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
          data-ocid="note.loading_state"
        >
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && notes.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          data-ocid="note.empty_state"
        >
          <div className="w-24 h-24 rounded-3xl bg-success/15 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-12 h-12 text-success/50" />
          </div>
          <p className="text-2xl text-muted-foreground">No notes yet</p>
          <p className="text-xl text-muted-foreground mt-2">
            Capture a precious memory today!
          </p>
        </motion.div>
      )}

      {/* Notes grid */}
      <AnimatePresence>
        <div className="space-y-4">
          {notes.map((note, index) => (
            <motion.div
              key={note.id.toString()}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ delay: index * 0.06 }}
              data-ocid={`note.item.${index + 1}`}
            >
              <Card className="shadow-card">
                <CardHeader className="pb-2 px-5 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-foreground">
                        {note.title}
                      </h3>
                      <p className="text-base text-muted-foreground mt-0.5">
                        {formatNoteDate(note.createdAt)}
                      </p>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label="Delete note"
                          data-ocid={`note.delete_button.${index + 1}`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent data-ocid="note.dialog">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-2xl">
                            Delete this note?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-lg">
                            "<em>{note.title}</em>" will be permanently deleted.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel
                            className="h-14 text-xl"
                            data-ocid="note.cancel_button"
                          >
                            Keep it
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              deleteNote.mutate(note.id, {
                                onSuccess: () => toast.success("Note deleted."),
                              });
                            }}
                            className="h-14 text-xl bg-destructive hover:bg-destructive/90"
                            data-ocid="note.confirm_button"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-5">
                  <p className="text-lg text-foreground whitespace-pre-wrap">
                    {note.content}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}
