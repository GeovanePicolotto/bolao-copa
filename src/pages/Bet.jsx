import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Loader2, ArrowLeft, Send } from "lucide-react";

import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiService } from "@/services/api";

export default function Bet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const [match, setMatch] = useState(null);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: "success" | "error", message }

  useEffect(() => {
    async function loadMatch() {
      try {
        const data = await apiService.getMatchById(id);
        setMatch(data);
      } catch {
        setFeedback({
          type: "error",
          message: "Partida não encontrada.",
        });
      } finally {
        setLoading(false);
      }
    }

    loadMatch();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!username) {
      navigate("/");
      return;
    }

    setSending(true);
    setFeedback(null);

    try {
      await apiService.createOrUpdateBet(id, {
        username,
        score_a: Number(scoreA),
        score_b: Number(scoreB),
      });

      setFeedback({
        type: "success",
        message: "Palpite enviado com sucesso!",
      });

      setTimeout(() => navigate("/ranking"), 1200);
    } catch (err) {
      const msg =
        err.response?.data?.error || "Erro ao enviar palpite.";
      setFeedback({ type: "error", message: msg });
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (!match) {
    return (
      <Layout>
        <div className="text-center py-20">
          <span className="text-4xl block mb-3">🔍</span>
          <p className="text-sm text-muted-foreground">
            Partida não encontrada.
          </p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => navigate("/matches")}
          >
            <ArrowLeft size={16} />
            Voltar às partidas
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Page header */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/matches")}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 cursor-pointer"
        >
          <ArrowLeft size={14} />
          Voltar
        </button>
        <h2 className="text-lg font-semibold text-foreground">
          Fazer Palpite
        </h2>
        <p className="text-sm text-muted-foreground">
          Jogando como <span className="font-medium text-foreground">{username}</span>
        </p>
      </div>

      <Card className="max-w-md">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit}>
            {/* Teams */}
            <div className="flex items-center justify-between gap-4 mb-6">
              {/* Team A */}
              <div className="flex-1 text-center">
                <span className="text-4xl block mb-2">
                  {match.team_a?.flag}
                </span>
                <p className="text-sm font-medium">{match.team_a?.name}</p>
              </div>

              <span className="text-xs font-semibold text-muted-foreground">
                VS
              </span>

              {/* Team B */}
              <div className="flex-1 text-center">
                <span className="text-4xl block mb-2">
                  {match.team_b?.flag}
                </span>
                <p className="text-sm font-medium">{match.team_b?.name}</p>
              </div>
            </div>

            {/* Score inputs */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 space-y-1.5">
                <label className="text-xs text-muted-foreground">
                  {match.team_a?.name}
                </label>
                <Input
                  type="number"
                  min="0"
                  value={scoreA}
                  onChange={(e) => setScoreA(e.target.value)}
                  className="h-12 text-center text-xl font-semibold"
                />
              </div>
              <span className="text-muted-foreground mt-5">×</span>
              <div className="flex-1 space-y-1.5">
                <label className="text-xs text-muted-foreground">
                  {match.team_b?.name}
                </label>
                <Input
                  type="number"
                  min="0"
                  value={scoreB}
                  onChange={(e) => setScoreB(e.target.value)}
                  className="h-12 text-center text-xl font-semibold"
                />
              </div>
            </div>

            {/* Feedback */}
            {feedback && (
              <div
                className={`rounded-lg px-4 py-3 text-sm mb-4 ${
                  feedback.type === "success"
                    ? "bg-success/10 text-success"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {feedback.message}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              className="w-full h-10"
              disabled={sending}
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Enviar Palpite
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Layout>
  );
}