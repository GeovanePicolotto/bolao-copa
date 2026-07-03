import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";

function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function formatTime(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusBadge(status) {
  if (status === "scheduled") {
    return <Badge variant="warning">Agendada</Badge>;
  }
  if (status === "finished") {
    return <Badge variant="success">Finalizada</Badge>;
  }
  return <Badge variant="secondary">{status}</Badge>;
}

export default function MatchCard({ match, onBet }) {
  const isFinished = match.status === "finished";

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-5">
        {/* Teams */}
        <div className="flex items-center justify-between gap-4">
          {/* Team A */}
          <div className="flex-1 text-center">
            <span className="text-3xl block mb-1.5">
              {match.team_a?.flag}
            </span>
            <p className="text-sm font-medium text-foreground">
              {match.team_a?.name}
            </p>
          </div>

          {/* Score / VS */}
          <div className="text-center px-3">
            {isFinished && match.real_score ? (
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground">
                  {match.real_score.a}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  ×
                </span>
                <span className="text-2xl font-bold text-foreground">
                  {match.real_score.b}
                </span>
              </div>
            ) : (
              <span className="text-sm font-semibold text-muted-foreground">
                VS
              </span>
            )}
          </div>

          {/* Team B */}
          <div className="flex-1 text-center">
            <span className="text-3xl block mb-1.5">
              {match.team_b?.flag}
            </span>
            <p className="text-sm font-medium text-foreground">
              {match.team_b?.name}
            </p>
          </div>
        </div>

        {/* Info row */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {formatDate(match.kickoff_at)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {formatTime(match.kickoff_at)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {getStatusBadge(match.status)}
            {!isFinished && onBet && (
              <Button size="sm" onClick={onBet}>
                Palpitar
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}