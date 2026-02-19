import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useProblems } from "@/context/ProblemsContext";
import { Problem, Difficulty, Status, Topic, ALL_TOPICS } from "@/types/problem";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Search, PlusCircle, Heart, ExternalLink, LayoutGrid, TableIcon,
  ChevronDown, ChevronUp, StickyNote,
} from "lucide-react";

type SortKey = "date" | "difficulty" | "title";
type ViewMode = "card" | "table";

const DIFF_ORDER: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };

export default function Problems() {
  const { problems, toggleFavorite, toggleStatus } = useProblems();
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [favOnly, setFavOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("date");
  const [view, setView] = useState<ViewMode>("card");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = [...problems];
    if (search) list = list.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    if (diffFilter !== "all") list = list.filter((p) => p.difficulty === diffFilter);
    if (statusFilter !== "all") list = list.filter((p) => p.status === statusFilter);
    if (topicFilter !== "all") list = list.filter((p) => p.topics.includes(topicFilter as Topic));
    if (favOnly) list = list.filter((p) => p.isFavorite);

    list.sort((a, b) => {
      if (sortBy === "date") return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === "difficulty") return DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty];
      return a.title.localeCompare(b.title);
    });
    return list;
  }, [problems, search, diffFilter, statusFilter, topicFilter, favOnly, sortBy]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Problems</h1>
        <Button asChild><Link to="/add-problem"><PlusCircle className="mr-2 h-4 w-4" /> Add</Link></Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search problems..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={diffFilter} onValueChange={setDiffFilter}>
          <SelectTrigger className="w-[130px]"><SelectValue placeholder="Difficulty" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Difficulties</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[120px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="To-Do">To-Do</SelectItem>
            <SelectItem value="Solved">Solved</SelectItem>
          </SelectContent>
        </Select>
        <Select value={topicFilter} onValueChange={setTopicFilter}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Topic" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Topics</SelectItem>
            {ALL_TOPICS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <Button variant={favOnly ? "default" : "outline"} size="icon" onClick={() => setFavOnly(!favOnly)}>
          <Heart className={`h-4 w-4 ${favOnly ? "fill-current" : ""}`} />
        </Button>
        <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortKey)}>
          <SelectTrigger className="w-[120px]"><SelectValue placeholder="Sort" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date Added</SelectItem>
            <SelectItem value="difficulty">Difficulty</SelectItem>
            <SelectItem value="title">Title</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex border rounded-md">
          <Button variant={view === "card" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-r-none" onClick={() => setView("card")}>
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button variant={view === "table" ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-l-none" onClick={() => setView("table")}>
            <TableIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} problem{filtered.length !== 1 ? "s" : ""}</p>

      {view === "card" ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProblemCard
              key={p.id}
              problem={p}
              isExpanded={expanded === p.id}
              onToggleExpand={() => setExpanded(expanded === p.id ? null : p.id)}
              onToggleFav={() => toggleFavorite(p.id)}
              onToggleStatus={() => toggleStatus(p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Topics</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {p.title}
                      {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-3 w-3 text-muted-foreground" /></a>}
                    </div>
                  </TableCell>
                  <TableCell><DifficultyBadge difficulty={p.difficulty} /></TableCell>
                  <TableCell>
                    <button onClick={() => toggleStatus(p.id)}><StatusBadge status={p.status} /></button>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">{p.topics.map((t) => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}</div>
                  </TableCell>
                  <TableCell>
                    <button onClick={() => toggleFavorite(p.id)}>
                      <Heart className={`h-4 w-4 ${p.isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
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

function ProblemCard({
  problem: p, isExpanded, onToggleExpand, onToggleFav, onToggleStatus,
}: {
  problem: Problem; isExpanded: boolean;
  onToggleExpand: () => void; onToggleFav: () => void; onToggleStatus: () => void;
}) {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{p.title}</span>
            {p.link && (
              <a href={p.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 text-muted-foreground hover:text-foreground" />
              </a>
            )}
          </div>
          <div className="flex items-center gap-2">
            <DifficultyBadge difficulty={p.difficulty} />
            <button onClick={onToggleStatus}><StatusBadge status={p.status} /></button>
          </div>
        </div>
        <button onClick={onToggleFav}>
          <Heart className={`h-5 w-5 transition-colors ${p.isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground hover:text-red-400"}`} />
        </button>
      </div>

      <div className="flex flex-wrap gap-1">
        {p.topics.map((t) => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}
      </div>

      <button onClick={onToggleExpand} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
        {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        {isExpanded ? "Hide details" : "Show details"}
      </button>

      {isExpanded && (
        <div className="space-y-2 pt-2 border-t text-sm">
          {p.notes && (
            <div className="flex items-start gap-2">
              <StickyNote className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <p className="text-muted-foreground">{p.notes}</p>
            </div>
          )}
          {(p.timeComplexity || p.spaceComplexity) && (
            <div className="flex gap-4 text-xs text-muted-foreground">
              {p.timeComplexity && <span>Time: <strong className="text-foreground">{p.timeComplexity}</strong></span>}
              {p.spaceComplexity && <span>Space: <strong className="text-foreground">{p.spaceComplexity}</strong></span>}
            </div>
          )}
          <p className="text-xs text-muted-foreground">Added: {p.createdAt}</p>
        </div>
      )}
    </Card>
  );
}
