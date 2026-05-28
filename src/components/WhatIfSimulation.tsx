import React, { useState } from 'react';
import { Zap, Play, RotateCcw } from 'lucide-react';

interface Disruption {
  type: 'delay' | 'blockage' | 'breakdown';
  target: string;
  severity: number;
  description: string;
}

interface WhatIfSimulationProps {
  onRunSimulation: (disruption: Disruption) => void;
  onReset: () => void;
  isRunning: boolean;
  lastResults?: {
    affectedTrains: number;
    totalDelayIncrease: number;
    alternativeRoutes: number;
    throughputImpact: number;
  };
}

export const WhatIfSimulation: React.FC<WhatIfSimulationProps> = ({
  onRunSimulation,
  onReset,
  isRunning,
  lastResults
}) => {
  const [selectedType, setSelectedType] = useState<'delay' | 'blockage' | 'breakdown'>('delay');
  const [selectedTarget, setSelectedTarget] = useState('T001');
  const [severity, setSeverity] = useState(10);

  const disruptions = {
    delay: [
      { value: 'T001', label: 'Express T001 delayed' },
      { value: 'T002', label: 'Local T002 delayed' },
      { value: 'T003', label: 'Goods T003 delayed' }
    ],
    blockage: [
      { value: 'Chennai-Gudur', label: 'Chennai-Gudur section blocked' },
      { value: 'Gudur-Nellore', label: 'Gudur-Nellore section blocked' },
      { value: 'Nellore-Ongole', label: 'Nellore-Ongole section blocked' }
    ],
    breakdown: [
      { value: 'T004', label: 'Goods T004 breakdown' },
      { value: 'T005', label: 'Local T005 breakdown' },
      { value: 'Platform-2', label: 'Platform 2 out of service' }
    ]
  };

  const handleRunSimulation = () => {
    const disruption: Disruption = {
      type: selectedType,
      target: selectedTarget,
      severity,
      description: disruptions[selectedType].find(d => d.value === selectedTarget)?.label || ''
    };
    onRunSimulation(disruption);
  };

  return (
    <div className="backdrop-blur-lg bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
          <Zap className="text-yellow-400" />
          <span>What-If Simulation</span>
        </h2>
        <div className="flex items-center space-x-2">
          {isRunning && (
            <>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-spin" />
              <span className="text-slate-300 text-sm">Simulating...</span>
            </>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Disruption Configuration */}
        <div className="space-y-6">
          <div>
            <label className="block text-white font-medium mb-3">Disruption Type</label>
            <div className="grid grid-cols-3 gap-2">
              {(['delay', 'blockage', 'breakdown'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setSelectedType(type);
                    setSelectedTarget(disruptions[type][0].value);
                  }}
                  className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors duration-200 ${
                    selectedType === type
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white font-medium mb-3">Target</label>
            <select
              value={selectedTarget}
              onChange={(e) => setSelectedTarget(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
            >
              {disruptions[selectedType].map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-white font-medium mb-3">
              Severity: {severity} {selectedType === 'delay' ? 'minutes' : 'level'}
            </label>
            <input
              type="range"
              min="5"
              max={selectedType === 'delay' ? '60' : '10'}
              step={selectedType === 'delay' ? '5' : '1'}
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-slate-400 mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleRunSimulation}
              disabled={isRunning}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-5 h-5" />
              <span>{isRunning ? 'Running...' : 'Run Simulation'}</span>
            </button>
            <button
              onClick={onReset}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Simulation Results</h3>
          
          {lastResults ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/60 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-400">{lastResults.affectedTrains}</div>
                  <div className="text-slate-400 text-sm">Affected Trains</div>
                </div>
                <div className="bg-slate-900/60 rounded-lg p-4">
                  <div className="text-2xl font-bold text-yellow-400">+{lastResults.totalDelayIncrease}m</div>
                  <div className="text-slate-400 text-sm">Total Delay Increase</div>
                </div>
                <div className="bg-slate-900/60 rounded-lg p-4">
                  <div className="text-2xl font-bold text-cyan-400">{lastResults.alternativeRoutes}</div>
                  <div className="text-slate-400 text-sm">Alternative Routes</div>
                </div>
                <div className="bg-slate-900/60 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-400">-{lastResults.throughputImpact}%</div>
                  <div className="text-slate-400 text-sm">Throughput Impact</div>
                </div>
              </div>

              <div className="bg-slate-900/60 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">AI Optimization Response</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <span className="text-slate-300">Rerouting 2 trains to alternative tracks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                    <span className="text-slate-300">Adjusting platform assignments</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    <span className="text-slate-300">Optimizing signal timing</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              <Zap className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Run a simulation to see the impact analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};