import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const medals = ["🥇", "🥈", "🥉"];

export default function RankingTable({ ranking }) {
  if (!ranking || ranking.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Nenhum dado de ranking disponível.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30">
            <TableHead className="w-20">Posição</TableHead>
            <TableHead>Jogador</TableHead>
            <TableHead className="text-right">Pontos</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ranking.map((user, index) => {
            const pos = user.ranking ?? index + 1;
            const medal = pos <= 3 ? medals[pos - 1] : null;

            return (
              <TableRow key={user.username}>
                <TableCell className="font-medium">
                  {medal ? (
                    <span className="text-lg">{medal}</span>
                  ) : (
                    <span className="text-muted-foreground text-sm">
                      {pos}º
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">
                        {user.username?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="font-medium text-sm">
                      {user.username}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <span className="font-semibold tabular-nums">
                    {user.points ?? 0}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">
                    pts
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}