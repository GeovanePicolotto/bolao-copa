import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import Layout from "@/components/Layout";
import RankingTable from "@/components/RankingTable";
import { apiService } from "@/services/api";

export default function Ranking() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService
      .getRanking()
      .then((data) => {
        if (Array.isArray(data)) {
          setRanking(data);
        }
      })
      .catch((err) => {
        console.error("Erro ao buscar ranking:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      {/* Page header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          🏆 Ranking
        </h2>
        <p className="text-sm text-muted-foreground">
          Classificação geral dos jogadores
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <RankingTable ranking={ranking} />
      )}
    </Layout>
  );
}