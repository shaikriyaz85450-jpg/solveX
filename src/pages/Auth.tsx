import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-2">
          {/* App Name */}
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            solveX
          </h1>

          {/* Tagline */}
          <p className="text-sm text-muted-foreground">
            Track your problem
          </p>

          {/* Page title */}
          <CardTitle className="text-xl mt-4">
            {isSignup ? "Create Account" : "Welcome Back"}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <div className="text-sm text-red-500 text-center">{error}</div>
          )}

          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button className="w-full" onClick={handleSubmit} disabled={loading}>
            {loading
              ? "Please wait..."
              : isSignup
              ? "Create Account"
              : "Login"}
          </Button>

          {!isSignup && (
            <button
              onClick={() => navigate("/reset-password")}
              className="text-sm text-primary underline block text-center"
            >
              Forgot password?
            </button>
          )}

          <div className="text-sm text-center">
            {isSignup ? (
              <span>
                Already have an account?{" "}
                <button
                  onClick={() => setIsSignup(false)}
                  className="text-primary underline"
                >
                  Login
                </button>
              </span>
            ) : (
              <span>
                New user?{" "}
                <button
                  onClick={() => setIsSignup(true)}
                  className="text-primary underline"
                >
                  Create account
                </button>
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
