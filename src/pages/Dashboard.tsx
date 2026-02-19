import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { useProblems } from "@/context/ProblemsContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { PlusCircle, ListChecks, Heart, Target, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const { problems } = useProblems();

  if (loading) return null; // or loading spinner
  if (!user) return <Navigate to="/auth" />;

  const total = problems.length;
  const solved = problems.filter((p) => p.status === "Solved").length;
  const todo = total - solved;
  const favorites = problems.filter((p) => p.isFavorite).length;
  const solveRate = total > 0 ? Math.round((solved / total) * 100) : 0;

  const easy = problems.filter((p) => p.difficulty === "Easy").length;
  const medium = problems.filter((p) => p.difficulty === "Medium").length;
  const hard = problems.filter((p) => p.difficulty === "Hard").length;

  const recent = [...problems].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Your DSA progress at a glance</p>
        </div>
        <Button asChild>
          <Link to="/add-problem"><PlusCircle className="mr-2 h-4 w-4" /> Add Problem</Link>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-3xl font-bold">{total}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Solved</CardTitle>
            <Target className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent><div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{solved}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">To-Do</CardTitle>
            <TrendingUp className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent><div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{todo}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Favorites</CardTitle>
            <Heart className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent><div className="text-3xl font-bold text-red-500">{favorites}</div></CardContent>
        </Card>
      </div>

      {/* Progress & Difficulty */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Solve Rate</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{solved} of {total} problems solved</span>
              <span className="font-medium">{solveRate}%</span>
            </div>
            <Progress value={solveRate} className="h-3" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Difficulty Breakdown</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "Easy", count: easy, color: "bg-emerald-500", pct: total ? (easy / total) * 100 : 0 },
                { label: "Medium", count: medium, color: "bg-amber-500", pct: total ? (medium / total) * 100 : 0 },
                { label: "Hard", count: hard, color: "bg-red-500", pct: total ? (hard / total) * 100 : 0 },
              ].map((d) => (
                <div key={d.label} className="flex items-center gap-3">
                  <span className="text-sm w-16 text-muted-foreground">{d.label}</span>
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${d.color}`} style={{ width: `${d.pct}%` }} />
                  </div>
                  <span className="text-sm font-medium w-6 text-right">{d.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent problems */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recently Added</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/problems">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recent.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-sm">{p.title}</span>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
