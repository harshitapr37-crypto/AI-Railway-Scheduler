import React from 'react';
import { Clock, TrendingUp as TrendingRight } from 'lucide-react';

interface TimelineTrain {
  id: string;
  type: 'Express' | 'Local' | 'Goods';
  startTime: number;
  currentTime: number;
  endTime: number;
  status: 'moving' | 'waiting' | 'delayed' | 'issue';
  delay: number;
  completionPercent: number;
  platformStatus: string;
}

interface TrainTimelineProps {
  trains: TimelineTrain[];
  currentTime: number;
}

export const TrainTimeline: React.FC<TrainTimelineProps> = ({ trains, currentTime }) => {
  const statusColors = {
    moving: 'bg-emerald-400',
    waiting: 'bg-yellow-400',
    delayed: 'bg-red-400',
    issue: 'bg-purple-400'
  };

  const typeColors = {
    Express: 'border-blue-400',
    Local: 'border-green-400',
    Goods: 'border-orange-400'
  };

  return (
    <div className="backdrop-blur-lg bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
          <Clock className="text-cyan-400" />
          <span>Train Timeline Simulation</span>
        </h2>
        <div className="flex items-center space-x-4">
          <div className="text-slate-400">Current Time: {currentTime} min</div>
          <div className="flex items-center space-x-2">
            <TrendingRight className="w-5 h-5 text-cyan-400" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Time axis */}
        <div className="flex justify-between text-sm text-slate-400 mb-4 px-4">
          {[0, 30, 60, 90, 120, 150, 180].map(time => (
            <div key={time} className="text-center">
              <div className="w-0.5 h-4 bg-slate-600 mx-auto mb-2" />
              {time}min
            </div>
          ))}
        </div>

        {/* Current time indicator */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-20 animate-pulse"
          style={{ left: `${(currentTime / 180) * 100}%` }}
        >
          <div className="absolute top-0 -translate-x-1/2 -translate-y-full">
            <div className="bg-cyan-400 text-slate-900 px-2 py-1 rounded text-xs font-bold">
              NOW
            </div>
          </div>
        </div>

        {/* Train timeline bars */}
        <div className="space-y-3">
          {trains.map((train) => (
            <div key={train.id} className="group relative">
              <div className="flex items-center space-x-4">
                {/* Train ID and info */}
                <div className="w-24 flex-shrink-0">
                  <div className="text-white font-bold">{train.id}</div>
                  <div className={`text-xs ${typeColors[train.type]} border rounded px-1`}>
                    {train.type}
                  </div>
                </div>

                {/* Timeline bar */}
                <div className="flex-1 relative h-8 bg-slate-700 rounded-lg overflow-hidden">
                  {/* Full journey background */}
                  <div 
                    className="absolute top-0 bottom-0 bg-slate-600 opacity-50"
                    style={{
                      left: `${(train.startTime / 180) * 100}%`,
                      width: `${((train.endTime - train.startTime) / 180) * 100}%`
                    }}
                  />
                  
                  {/* Progress bar */}
                  <div 
                    className={`absolute top-0 bottom-0 ${statusColors[train.status]} transition-all duration-1000`}
                    style={{
                      left: `${(train.startTime / 180) * 100}%`,
                      width: `${((train.currentTime - train.startTime) / 180) * 100}%`
                    }}
                  />

                  {/* Delay indicator */}
                  {train.delay > 0 && (
                    <div 
                      className="absolute top-0 bottom-0 bg-red-400/50 border-l-2 border-red-400"
                      style={{
                        left: `${((train.currentTime - train.delay) / 180) * 100}%`,
                        width: `${(train.delay / 180) * 100}%`
                      }}
                    />
                  )}
                </div>

                {/* Status and completion */}
                <div className="w-32 flex-shrink-0 text-right">
                  <div className={`text-sm font-medium ${
                    train.status === 'moving' ? 'text-emerald-400' :
                    train.status === 'waiting' ? 'text-yellow-400' :
                    train.status === 'delayed' ? 'text-red-400' :
                    'text-purple-400'
                  }`}>
                    {train.completionPercent}% Complete
                  </div>
                  <div className="text-xs text-slate-400">
                    {train.platformStatus}
                  </div>
                </div>
              </div>

              {/* Hover tooltip */}
              <div className="absolute left-1/2 top-full mt-2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
                <div className="bg-slate-900 border border-slate-600 rounded-lg p-4 text-sm min-w-max shadow-xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-white font-bold mb-2">{train.id} Details</div>
                      <div className="text-slate-300">Type: {train.type}</div>
                      <div className="text-slate-300">Completion: {train.completionPercent}%</div>
                    </div>
                    <div>
                      <div className="text-white font-bold mb-2">Status</div>
                      <div className={`${
                        train.delay > 0 ? 'text-red-400' : 'text-emerald-400'
                      }`}>
                        Delay: {train.delay}min
                      </div>
                      <div className="text-slate-300">{train.platformStatus}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};