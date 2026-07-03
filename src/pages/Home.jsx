import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

import Layout from "@/components/Layout";
import MatchCard from "@/components/MatchCard";
import { apiService } from "@/services/api";

export default function Home() {
  const navigate = useNavigate();

  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCurrentMatch() {
      try {
        const data = await apiService.getCurrentMatch();
        setMatch(data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Nenhuma partida cadastrada no momento.");
        } else {
          setError("Erro ao carregar partida.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadCurrentMatch();
  }, []);

  return (
    <Layout>
      {/* Page header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">Início</h2>
        <p className="text-sm text-muted-foreground">
          Partida em destaque
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!loading && error && (
        <div className="text-center py-20">
          <span className="text-4xl block mb-3">📭</span>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      )}

      {!loading && match && (
        <div className="max-w-lg">
          <MatchCard
            match={match}
            onBet={() => navigate(`/bet/${match.id}`)}
          />
        </div>
      )}
    </Layout>
  );
}