import { useState } from "react";
import { useProblems } from "@/context/ProblemsContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { PlusCircle, Pencil, Trash2, FolderOpen, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

export default function Collections() {
  const { collections, problems, addCollection, renameCollection, deleteCollection } = useProblems();
  const [newName, setNewName] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [selectedCol, setSelectedCol] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAdd = () => {
    if (!newName.trim()) return;
    addCollection(newName.trim());
    setNewName("");
    setDialogOpen(false);
    toast.success("Collection created!");
  };

  const handleRename = (id: string) => {
    if (!editName.trim()) return;
    renameCollection(id, editName.trim());
    setEditId(null);
    toast.success("Collection renamed!");
  };

  const handleDelete = (id: string) => {
    deleteCollection(id);
    toast.success("Collection deleted!");
  };

  if (selectedCol) {
    const col = collections.find((c) => c.id === selectedCol);
    const colProblems = problems.filter((p) => p.collectionIds.includes(selectedCol));
    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedCol(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-4 w-4" /> Back to Collections
        </button>
        <h1 className="text-2xl font-bold tracking-tight">{col?.name}</h1>
        <p className="text-muted-foreground">{colProblems.length} problem{colProblems.length !== 1 ? "s" : ""}</p>
        {colProblems.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">No problems in this collection yet.</Card>
        ) : (
          <div className="space-y-2">
            {colProblems.map((p) => (
              <Card key={p.id} className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-sm">{p.title}</span>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
                <StatusBadge status={p.status} />
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Collections</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> New Collection</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create Collection</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Collection name..." value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdd()} />
              <Button onClick={handleAdd} className="w-full">Create</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => {
          const colProblems = problems.filter((p) => p.collectionIds.includes(col.id));
          const solved = colProblems.filter((p) => p.status === "Solved").length;
          const pct = colProblems.length > 0 ? Math.round((solved / colProblems.length) * 100) : 0;

          return (
            <Card key={col.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedCol(col.id)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  {editId === col.id ? (
                    <Input
                      className="h-7 text-sm"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onBlur={() => handleRename(col.id)}
                      onKeyDown={(e) => e.key === "Enter" && handleRename(col.id)}
                      onClick={(e) => e.stopPropagation()}
                      autoFocus
                    />
                  ) : (
                    <CardTitle className="text-base flex items-center gap-2">
                      <FolderOpen className="h-4 w-4 text-muted-foreground" />
                      {col.name}
                    </CardTitle>
                  )}
                  {col.isCustom && editId !== col.id && (
                    <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { setEditId(col.id); setEditName(col.name); }}>
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDelete(col.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{colProblems.length} problem{colProblems.length !== 1 ? "s" : ""}</span>
                  <span>{pct}% done</span>
                </div>
                <Progress value={pct} className="h-2" />
                {!col.isCustom && <Badge variant="secondary" className="text-xs">Built-in</Badge>}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
