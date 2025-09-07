import { useEffect, useState } from "react";
import MatchCard from "./components/MatchCard";

type Match = {
  id: string;
  title: string;
  date: number;
  poster?: string;
  teams?: {
    home?: { name: string; badge: string };
    away?: { name: string; badge: string };
  };
};

function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatches() {
      try {
        const res = await fetch(
          "https://the-gol-server.vercel.app/api/matches/live"
        );
        const data = await res.json();
        setMatches(data);
      } catch (err) {
        console.error("Error fetching matches:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMatches();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">Streamed Matches</h1>
          <p className="text-gray-200 mt-2">All live and upcoming sports</p>
        </div>
      </header>

      {/* Matches */}
      <main className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">All Matches</h2>

        {loading ? (
          <p className="text-gray-400">Loading matches...</p>
        ) : matches.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No matches available.</p>
        )}
      </main>
    </div>
  );
}

export default App;
