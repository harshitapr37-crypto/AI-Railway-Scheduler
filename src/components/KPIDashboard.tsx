import React from 'react';
import { Train, Clock, AlertTriangle, MapPin, Activity, Square } from 'lucide-react';

interface KPIDashboardProps {
  trainsMoving: number;
  averageDelay: number;
  delayedTrains: number;
  heldTrains: number;
  platformUsage: number;
  blockedSections: number;
}

export const KPIDashboard: React.FC<KPIDashboardProps> = ({
  trainsMoving,
  averageDelay,
  delayedTrains,
  heldTrains,
  platformUsage,
  blockedSections
}) => {
  const kpis = [
    {
      icon: Train,
      title: 'Trains Moving',
      value: trainsMoving,
      unit: '',
      color: 'text-emerald-400',
      bgGlow: 'bg-emerald-400/10'
    },
    {
      icon: Clock,
      title: 'Average Delay',
      value: averageDelay,
      unit: 'min',
      color: averageDelay > 5 ? 'text-yellow-400' : 'text-emerald-400',
      bgGlow: averageDelay > 5 ? 'bg-yellow-400/10' : 'bg-emerald-400/10'
    },
    {
      icon: AlertTriangle,
      title: 'Delayed Trains',
      value: delayedTrains,
      unit: '',
      color: delayedTrains > 0 ? 'text-red-400' : 'text-emerald-400',
      bgGlow: delayedTrains > 0 ? 'bg-red-400/10' : 'bg-emerald-400/10'
    },
    {
      icon: Square,
      title: 'Held Trains',
      value: heldTrains,
      unit: '',
      color: heldTrains > 0 ? 'text-yellow-400' : 'text-emerald-400',
      bgGlow: heldTrains > 0 ? 'bg-yellow-400/10' : 'bg-emerald-400/10'
    },
    {
      icon: MapPin,
      title: 'Platform Usage',
      value: platformUsage,
      unit: '%',
      color: platformUsage > 80 ? 'text-orange-400' : 'text-cyan-400',
      bgGlow: platformUsage > 80 ? 'bg-orange-400/10' : 'bg-cyan-400/10'
    },
    {
      icon: Activity,
      title: 'Blocked Sections',
      value: blockedSections,
      unit: '',
      color: blockedSections > 0 ? 'text-red-400' : 'text-emerald-400',
      bgGlow: blockedSections > 0 ? 'bg-red-400/10' : 'bg-emerald-400/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
      {kpis.map((kpi, index) => (
        <div
          key={index}
          className={`group relative overflow-hidden backdrop-blur-xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 rounded-3xl p-6 hover:bg-slate-800/80 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/30 ${kpi.bgGlow} hover:border-cyan-400/50`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-2xl ${kpi.bgGlow} border border-slate-600/30`}>
              <kpi.icon className={`w-8 h-8 ${kpi.color} group-hover:scale-110 transition-transform duration-300 drop-shadow-lg`} />
            </div>
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50" />
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline space-x-1">
              <span className={`text-4xl font-black ${kpi.color} drop-shadow-lg`}>
                {kpi.value}
              </span>
              <span className={`text-lg ${kpi.color} opacity-90 font-bold`}>
                {kpi.unit}
              </span>
            </div>
            <p className="text-slate-200 text-sm font-bold">
              {kpi.title}
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
        </div>
      ))}
    </div>
  );
};