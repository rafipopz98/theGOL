import React from "react";
import { Link } from "react-router-dom";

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

interface Props {
  match: Match;
}

const MatchCard: React.FC<Props> = ({ match }) => {
  const formatDate = (timestamp: number) =>
    new Date(timestamp).toLocaleString(undefined, {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors cursor-pointer">
      <Link to={`/match/${match.id}`} state={{ match }}>
        {/* Poster or fallback */}
        <div className="aspect-video relative">
          {match.poster ? (
            <img
              src={`https://streamed.pk/${match.poster}`}
              alt={match.title}
              className="w-full h-full object-cover"
            />
          ) : match.teams?.home?.badge && match.teams?.away?.badge ? (
            <img
              src={`https://streamed.pk/api/images/poster/${match.teams.home.badge}/${match.teams.away.badge}.webp`}
              alt={`${match.teams.home.name} vs ${match.teams.away.name}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <span className="text-gray-300 text-sm text-center px-4">
                {match.title}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-white font-medium text-sm mb-1 line-clamp-2">
            {match.title}
          </h3>
          <p className="text-gray-400 text-xs">{formatDate(match.date)}</p>
        </div>
      </Link>
    </div>
  );
};

export default MatchCard;
