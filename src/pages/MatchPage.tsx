import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

interface Stream {
  id: string;
  streamNo: number;
  language: string;
  hd: boolean;
  embedUrl: string;
  source: string;
}

const MatchPage: React.FC = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const match = state?.match; // from Link

  const [streams, setStreams] = useState<Stream[]>([]);
  const [selected, setSelected] = useState<Stream | null>(null);

  useEffect(() => {
    if (!match) return;

    async function fetchStreams() {
      try {
        let all: Stream[] = [];

        for (const s of match.sources) {
          const res = await fetch(
            `https://streamed.pk/api/stream/${s.source}/${s.id}`
          );
          const data: Stream[] = await res.json();
          all = [...all, ...data];
        }

        setStreams(all);
        if (all.length > 0) setSelected(all[0]); // default first stream
      } catch (err) {
        console.error("Error fetching streams:", err);
      }
    }

    fetchStreams();
  }, [match]);

  if (!match)
    return <p className="text-center text-gray-400">Match not found</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">{match.title}</h1>

      {/* Player */}
      {selected ? (
        <div className="mb-6">
          <iframe
            src={selected.embedUrl}
            width="100%"
            height="500"
            allowFullScreen
            className="rounded-lg border border-gray-700 w-full"
          />
          <p className="mt-2 text-gray-300">
            {selected.language} {selected.hd ? "(HD)" : "(SD)"}
          </p>
        </div>
      ) : (
        <p className="text-gray-400">Loading streams...</p>
      )}

      {/* Stream List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {streams.map((s) => (
          <button
            key={`${s.source}-${s.streamNo}`}
            onClick={() => setSelected(s)}
            className={`p-3 rounded bg-gray-800 text-left hover:bg-gray-700 ${
              selected?.id === s.id && selected?.streamNo === s.streamNo
                ? "border border-blue-500"
                : ""
            }`}
          >
            <p className="font-medium">{s.language}</p>
            <p className="text-xs text-gray-400">
              Source: {s.source} • Stream #{s.streamNo}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MatchPage;
