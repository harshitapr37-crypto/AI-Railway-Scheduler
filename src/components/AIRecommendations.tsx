import React from 'react';
import { Brain, CheckCircle, RotateCcw, TrendingUp, AlertCircle } from 'lucide-react';

interface Recommendation {
  id: string;
  type: 'priority' | 'diversion' | 'hold' | 'platform';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  estimatedImprovement: string;
  trainIds: string[];
}

interface AIRecommendationsProps {
  recommendations: Recommendation[];
  onAccept: (id: string) => void;
  onOverride: (id: string) => void;
  acceptedRecommendations: string[];
}

export const AIRecommendations: React.FC<AIRecommendationsProps> = ({
  recommendations,
  onAccept,
  onOverride,
  acceptedRecommendations
}) => {
  const impactColors = {
    high: 'text-emerald-400 bg-emerald-400/20 border-emerald-400/50 shadow-emerald-400/20',
    medium: 'text-yellow-400 bg-yellow-400/20 border-yellow-400/50 shadow-yellow-400/20',
    low: 'text-blue-400 bg-blue-400/20 border-blue-400/50 shadow-blue-400/20'
  };

  const typeIcons = {
    priority: TrendingUp,
    diversion: RotateCcw,
    hold: AlertCircle,
    platform: CheckCircle
  };

  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 border border-slate-700/50 rounded-3xl p-8 mb-8 shadow-2xl shadow-purple-500/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center space-x-3">
          <Brain className="text-purple-400 animate-pulse w-8 h-8" />
          <span>AI Recommendations</span>
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
          <span className="text-slate-200 text-sm font-medium">ML Engine Active</span>
        </div>
      </div>

      {/* Accepted Recommendations Banner */}
      {acceptedRecommendations.length > 0 && (
        <div className="mb-6 p-4 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-500/30 rounded-2xl">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-bold">Recently Accepted Recommendations</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {acceptedRecommendations.map((recId, index) => (
              <span key={index} className="px-3 py-1 bg-emerald-500/30 text-emerald-300 rounded-full text-sm font-medium border border-emerald-500/50">
                {recId} ✓
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {recommendations.map((rec) => {
          const IconComponent = typeIcons[rec.type];
          return (
            <div
              key={rec.id}
              className="group relative backdrop-blur-md bg-gradient-to-br from-slate-900/70 to-slate-800/70 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-400/20 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-cyan-400/20 rounded-xl border border-cyan-400/30">
                      <IconComponent className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{rec.title}</h3>
                      <p className="text-slate-200 text-sm mt-1">{rec.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {/* Confidence Score */}
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-300 text-sm font-medium">Confidence:</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-3 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500 shadow-lg"
                            style={{ width: `${rec.confidence}%` }}
                          />
                        </div>
                        <span className="text-cyan-400 font-bold">{rec.confidence}%</span>
                      </div>
                    </div>

                    {/* Impact Level */}
                    <div className={`px-4 py-2 rounded-full border text-sm font-bold shadow-lg ${impactColors[rec.impact]}`}>
                      {rec.impact.toUpperCase()} Impact
                    </div>

                    {/* Affected Trains */}
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-300 text-sm font-medium">Trains:</span>
                      <div className="flex space-x-1">
                        {rec.trainIds.map(trainId => (
                          <span key={trainId} className="px-2 py-1 bg-slate-700/80 text-cyan-400 rounded-lg text-xs font-mono border border-slate-600/50">
                            {trainId}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Estimated Improvement */}
                  <div className="flex items-center space-x-3 bg-gradient-to-r from-slate-800/60 to-slate-700/60 rounded-xl p-4 border border-slate-600/30">
                    <div className="p-1 bg-emerald-400/20 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-slate-200 text-sm font-medium">Expected improvement:</span>
                    <span className="text-emerald-400 font-bold">{rec.estimatedImprovement}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col space-y-2 ml-6">
                  <button
                    onClick={() => onAccept(rec.id)}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white rounded-xl transition-all duration-200 text-sm font-bold shadow-lg hover:shadow-emerald-500/30 hover:scale-105"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Accept</span>
                  </button>
                  <button
                    onClick={() => onOverride(rec.id)}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white rounded-xl transition-all duration-200 text-sm font-bold shadow-lg hover:shadow-slate-500/30 hover:scale-105"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Override</span>
                  </button>
                </div>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </div>
          );
        })}
      </div>

      {recommendations.length === 0 && (
        <div className="text-center py-8">
          <div className="p-4 bg-slate-700/30 rounded-full w-fit mx-auto mb-4">
            <Brain className="w-16 h-16 text-slate-500 mx-auto" />
          </div>
          <p className="text-slate-300 font-medium">All systems running optimally. No recommendations at this time.</p>
        </div>
      )}
    </div>
  );
};