import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

import Layout from "@/components/Layout";
import MatchCard from "@/components/MatchCard";
import { apiService } from "@/services/api";

export default function Matches() {
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiService
      .getMatches()
      .then((data) => {
        if (Array.isArray(data)) {
          setMatches(data);
        }
      })
      .catch(() => {
        setError("Não foi possível carregar as partidas.");
      })
      .finally(() => setLoading(false));
  }, []);

  // Separate scheduled and finished
  const scheduled = matches.filter((m) => m.status === "scheduled");
  const finished = matches.filter((m) => m.status === "finished");

  return (
    <Layout>
      {/* Page header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">Partidas</h2>
        <p className="text-sm text-muted-foreground">
          Todas as partidas do bolão
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!loading && error && (
        <div className="text-center py-20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {!loading && !error && matches.length === 0 && (
        <div className="text-center py-20">
          <span className="text-4xl block mb-3">📭</span>
          <p className="text-sm text-muted-foreground">
            Nenhuma partida encontrada.
          </p>
        </div>
      )}

      {!loading && !error && matches.length > 0 && (
        <div className="space-y-8">
          {/* Scheduled */}
          {scheduled.length > 0 && (
            <section>
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Agendadas ({scheduled.length})
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {scheduled.map((match) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    onBet={() => navigate(`/bet/${match.id}`)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Finished */}
          {finished.length > 0 && (
            <section>
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Finalizadas ({finished.length})
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {finished.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </Layout>
  );
}