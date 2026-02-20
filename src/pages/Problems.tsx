import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useProblems } from "@/context/ProblemsContext";
import { Problem, Difficulty, Topic } from "@/types/problem";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  PlusCircle,
  Heart,
  LayoutGrid,
  TableIcon,
  ChevronDown,
  ChevronUp,
  StickyNote,
  Trash2,
} from "lucide-react";

type SortKey = "date" | "difficulty" | "title";
type ViewMode = "card" | "table";

const DIFF_ORDER: Record<Difficulty, number> = {
  Easy: 0,
  Medium: 1,
  Hard: 2,
};

export default function Problems() {
  const { problems, toggleFavorite, toggleStatus, deleteProblem } =
    useProblems();

  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [favOnly, setFavOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("date");
  const [view, setView] = useState<ViewMode>("card");
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    const ok = window.confirm("Delete this problem?");
    if (!ok) return;
    await deleteProblem(id);
  };

  const filtered = useMemo(() => {
    let list = [...problems];

    if (search)
      list = list.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    if (diffFilter !== "all")
      list = list.filter((p) => p.difficulty === diffFilter);
    if (statusFilter !== "all")
      list = list.filter((p) => p.status === statusFilter);
    if (favOnly) list = list.filter((p) => p.isFavorite);

    list.sort((a, b) => {
      if (sortBy === "date")
        return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === "difficulty")
        return DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty];
      return a.title.localeCompare(b.title);
    });

    return list;
  }, [problems, search, diffFilter, statusFilter, favOnly, sortBy]);

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Problems</h1>
        <Button asChild>
          <Link to="/add-problem">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add
          </Link>
        </Button>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search problems..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Select value={diffFilter} onValueChange={setDiffFilter}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="To-Do">To-Do</SelectItem>
            <SelectItem value="Solved">Solved</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant={favOnly ? "default" : "outline"}
          size="icon"
          onClick={() => setFavOnly(!favOnly)}
        >
          <Heart className={`h-4 w-4 ${favOnly ? "fill-current" : ""}`} />
        </Button>

        <div className="flex border rounded-md">
          <Button
            size="icon"
            variant={view === "card" ? "secondary" : "ghost"}
            onClick={() => setView("card")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant={view === "table" ? "secondary" : "ghost"}
            onClick={() => setView("table")}
          >
            <TableIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* CARD VIEW */}
      {view === "card" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProblemCard
              key={p.id}
              problem={p}
              expanded={expanded === p.id}
              onExpand={() =>
                setExpanded(expanded === p.id ? null : p.id)
              }
              onFav={() => toggleFavorite(p.id)}
              onStatus={() => toggleStatus(p.id)}
              onDelete={() => handleDelete(p.id)}
            />
          ))}
        </div>
      )}

      {/* TABLE VIEW */}
      {view === "table" && (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Topics</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.title}</TableCell>
                  <TableCell>
                    <DifficultyBadge difficulty={p.difficulty} />
                  </TableCell>
                  <TableCell>
                    <button onClick={() => toggleStatus(p.id)}>
                      <StatusBadge status={p.status} />
                    </button>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {p.topics.map((t) => (
                        <Badge key={t} variant="secondary">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <button onClick={() => toggleFavorite(p.id)}>
                      <Heart
                        className={`h-4 w-4 ${
                          p.isFavorite
                            ? "fill-red-500 text-red-500"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

/* CARD COMPONENT */
function ProblemCard({
  problem,
  expanded,
  onExpand,
  onFav,
  onStatus,
  onDelete,
}: {
  problem: Problem;
  expanded: boolean;
  onExpand: () => void;
  onFav: () => void;
  onStatus: () => void;
  onDelete: () => void;
}) {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex justify-between">
        <div>
          <h3 className="font-medium">{problem.title}</h3>
          <div className="flex gap-2 mt-1">
            <DifficultyBadge difficulty={problem.difficulty} />
            <button onClick={onStatus}>
              <StatusBadge status={problem.status} />
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={onFav}>
            <Heart
              className={`h-5 w-5 ${
                problem.isFavorite
                  ? "fill-red-500 text-red-500"
                  : "text-muted-foreground"
              }`}
            />
          </button>
          <button
  onClick={onDelete}
  className="p-1 rounded-md hover:bg-red-500/10"
  title="Delete problem"
>
  <Trash2 className="h-5 w-5 text-red-500" />
</button>
        </div>
      </div>

      <button
        onClick={onExpand}
        className="text-xs text-muted-foreground flex items-center gap-1"
      >
        {expanded ? <ChevronUp /> : <ChevronDown />}
        {expanded ? "Hide details" : "Show details"}
      </button>

      {expanded && problem.notes && (
        <div className="text-sm text-muted-foreground flex gap-2">
          <StickyNote className="h-4 w-4" />
          {problem.notes}
        </div>
      )}
    </Card>
  );
}