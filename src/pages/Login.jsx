import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!username.trim()) {
      setError("Digite seu nome para continuar.");
      return;
    }

    localStorage.setItem("username", username.trim());
    navigate("/home");
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Card className="w-full max-w-sm shadow-lg border-0">
        <CardContent className="p-8">
          <form onSubmit={handleLogin}>
            {/* Icon + Title */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/5 mb-4">
                <span className="text-3xl">⚽</span>
              </div>
              <h1 className="text-xl font-semibold text-foreground">
                Bolão Copa 2026
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Faça seus palpites e dispute com amigos
              </p>
            </div>

            {/* Input */}
            <div className="space-y-2 mb-6">
              <label
                htmlFor="username-input"
                className="text-sm font-medium text-foreground"
              >
                Seu nome
              </label>
              <Input
                id="username-input"
                type="text"
                placeholder="Ex: João"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                autoFocus
                className="h-10"
              />
              {error && (
                <p className="text-xs text-destructive">{error}</p>
              )}
            </div>

            {/* Button */}
            <Button type="submit" className="w-full h-10">
              Entrar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}