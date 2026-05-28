import React from 'react';
import { MapPin, Circle, Train as TrainIcon, Plus, Minus, Zap } from 'lucide-react';

interface Train {
  id: string;
  type: 'Express' | 'Local' | 'Goods';
  position: number;
  status: 'moving' | 'waiting' | 'delayed' | 'issue';
  currentSection: string;
  delay: number;
  progress: number;
  speed: number;
}

interface Station {
  name: string;
  position: number;
  platformsUsed: number;
  totalPlatforms: number;
  congested: boolean;
}

interface DigitalTwinMapProps {
  trains: Train[];
  stations: Station[];
  onSpeedChange: (trainId: string, newSpeed: number) => void;
}

export const DigitalTwinMap: React.FC<DigitalTwinMapProps> = ({ trains, stations, onSpeedChange }) => {
  const statusColors = {
    moving: 'text-emerald-400 bg-emerald-400/30 border-emerald-400/50',
    waiting: 'text-yellow-400 bg-yellow-400/30 border-yellow-400/50',
    delayed: 'text-red-400 bg-red-400/30 border-red-400/50',
    issue: 'text-purple-400 bg-purple-400/30 border-purple-400/50'
  };

  const typeIcons = {
    Express: '🚅',
    Local: '🚊',
    Goods: '🚛'
  };

  return (
    <div className="backdrop-blur-xl bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 border border-slate-700/50 rounded-3xl p-8 mb-8 shadow-2xl shadow-cyan-500/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent flex items-center space-x-3">
          <MapPin className="text-cyan-400 w-8 h-8" />
          <span>Digital Twin Railway Map</span>
        </h2>
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50" />
            <span className="text-slate-200 font-medium">Live Simulation</span>
          </div>
          <div className="text-cyan-300 font-medium">Chennai → Vijayawada Route</div>
        </div>
      </div>

      {/* Railway Track */}
      <div className="relative">
        {/* Main track line */}
        <div className="relative h-32 bg-gradient-to-r from-slate-700/80 via-slate-600/80 to-slate-700/80 rounded-2xl overflow-hidden border border-slate-600/50 shadow-inner">
          {/* Railway sleepers effect */}
          <div className="absolute inset-0 bg-repeat-x opacity-30" 
               style={{
                 backgroundImage: 'linear-gradient(90deg, transparent 0%, #64748b 3%, transparent 6%)',
                 backgroundSize: '25px 100%'
               }} 
          />
          
          {/* Track rails */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-slate-500 via-slate-400 to-slate-500 transform -translate-y-1/2" />
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-slate-500 via-slate-400 to-slate-500 transform -translate-y-1/2 mt-4" />
          
          {/* Stations */}
          {stations.map((station, index) => (
            <div
              key={station.name}
              className="absolute top-0 bottom-0 flex flex-col justify-center"
              style={{ left: `${station.position}%` }}
            >
              {/* Station marker */}
              <div className={`relative z-10 w-6 h-6 rounded-full border-3 shadow-lg ${
                station.congested 
                  ? 'bg-red-400 border-red-300 animate-pulse shadow-red-400/50' 
                  : 'bg-cyan-400 border-cyan-300 shadow-cyan-400/50'
              }`}>
                <div className="absolute inset-1 bg-white/20 rounded-full" />
              </div>
              
              {/* Station info */}
              <div className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 text-center min-w-max">
                <div className="text-white font-bold text-sm bg-slate-900/80 px-2 py-1 rounded-lg border border-slate-600/50">
                  {station.name}
                </div>
                <div className={`text-xs mt-1 font-medium ${
                  station.platformsUsed === station.totalPlatforms ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  Platforms: {station.platformsUsed}/{station.totalPlatforms}
                </div>
              </div>
            </div>
          ))}

          {/* Trains */}
          {trains.map((train) => (
            <div
              key={train.id}
              className="absolute top-1/2 transform -translate-y-1/2 group cursor-pointer z-20"
              style={{ 
                left: `${train.position}%`,
                transition: 'left 1.5s ease-in-out'
              }}
            >
              <div className={`relative flex items-center justify-center w-12 h-12 rounded-2xl border-2 ${statusColors[train.status]} backdrop-blur-md transition-all duration-300 group-hover:scale-125 group-hover:shadow-2xl shadow-lg`}>
                <span className="text-2xl filter drop-shadow-lg">{typeIcons[train.type]}</span>
                
                {/* Status indicator */}
                <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-800 ${
                  train.status === 'moving' ? 'bg-emerald-400 animate-pulse' :
                  train.status === 'waiting' ? 'bg-yellow-400 animate-bounce' :
                  train.status === 'delayed' ? 'bg-red-400 animate-ping' :
                  'bg-purple-400 animate-spin'
                } shadow-lg`} />
                
                {/* Speed indicator */}
                <div className="absolute -bottom-1 -right-1 bg-slate-900 text-cyan-400 text-xs font-bold px-1 rounded border border-cyan-400/50">
                  {train.speed.toFixed(1)}x
                </div>
              </div>

              {/* Hover tooltip */}
              <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-30">
                <div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-4 text-sm min-w-max shadow-2xl shadow-cyan-500/20">
                  <div className="text-white font-bold text-lg mb-2 flex items-center space-x-2">
                    <span>{train.id}</span>
                    <span className="text-cyan-400">({train.type})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="text-slate-400">Section:</div>
                      <div className="text-slate-200 font-medium">{train.currentSection}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Speed:</div>
                      <div className="text-cyan-400 font-bold">{train.speed.toFixed(1)}x</div>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-600/50">
                    <div className={`font-medium ${train.delay > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    Delay: {train.delay}min
                    </div>
                    <div className="text-cyan-400 font-medium">Progress: {train.progress}%</div>
                  </div>
                  
                  {/* Speed controls */}
                  <div className="mt-3 pt-2 border-t border-slate-600/50">
                    <div className="text-slate-400 text-xs mb-2">Speed Control:</div>
                    <div className="flex items-center space-x-2 pointer-events-auto">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeedChange(train.id, Math.max(0.1, train.speed - 0.2));
                        }}
                        className="w-6 h-6 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3 h-3 text-white" />
                      </button>
                      <div className="text-white font-mono text-xs bg-slate-700/50 px-2 py-1 rounded">
                        {train.speed.toFixed(1)}x
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeedChange(train.id, Math.min(3.0, train.speed + 0.2));
                        }}
                        className="w-6 h-6 bg-emerald-500/80 hover:bg-emerald-500 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section labels */}
        <div className="flex justify-between mt-8 text-slate-300 text-sm font-medium">
          <span className="bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-600/30">Chennai</span>
          <span className="bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-600/30">Gudur</span>
          <span className="bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-600/30">Nellore</span>
          <span className="bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-600/30">Ongole</span>
          <span className="bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-600/30">Vijayawada</span>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 p-4 bg-gradient-to-r from-slate-900/60 to-slate-800/60 rounded-2xl border border-slate-600/30">
          <div className="flex items-center space-x-2">
            <Circle className="w-4 h-4 text-emerald-400 fill-current drop-shadow-lg" />
            <span className="text-sm text-slate-200 font-medium">On Time</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="w-4 h-4 text-yellow-400 fill-current drop-shadow-lg" />
            <span className="text-sm text-slate-200 font-medium">Waiting</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="w-4 h-4 text-red-400 fill-current drop-shadow-lg" />
            <span className="text-sm text-slate-200 font-medium">Delayed</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="w-4 h-4 text-purple-400 fill-current drop-shadow-lg" />
            <span className="text-sm text-slate-200 font-medium">System Issue</span>
          </div>
          <div className="flex items-center space-x-2 ml-auto">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-300 font-medium">Hover trains for speed control</span>
          </div>
        </div>
      </div>
    </div>
  );
};