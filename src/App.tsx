import React, { useState } from 'react';
import { Train, Play, Pause, BarChart3, Map, Monitor, Brain, Zap } from 'lucide-react';
import { KPIDashboard } from './components/KPIDashboard';
import { DigitalTwinMap } from './components/DigitalTwinMap';
import { TrainTimeline } from './components/TrainTimeline';
import { AIRecommendations } from './components/AIRecommendations';
import { WhatIfSimulation } from './components/WhatIfSimulation';
import { useTrainSimulation } from './hooks/useTrainSimulation';

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'map' | 'monitor' | 'ai' | 'whatif'>('overview');
  const [whatIfResults, setWhatIfResults] = useState<any>(null);
  const [isWhatIfRunning, setIsWhatIfRunning] = useState(false);

  const {
    trains,
    stations,
    recommendations,
    acceptedRecommendations,
    kpis,
    currentTime,
    isRunning,
    toggleSimulation,
    handleAcceptRecommendation,
    handleOverrideRecommendation,
    handleSpeedChange,
    runWhatIfSimulation
  } = useTrainSimulation();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'map', label: 'Railway Map', icon: Map },
    { id: 'monitor', label: 'Train Monitor', icon: Monitor },
    { id: 'ai', label: 'AI Recommendations', icon: Brain },
    { id: 'whatif', label: 'What-If Analysis', icon: Zap }
  ];

  const handleWhatIfSimulation = (disruption: any) => {
    setIsWhatIfRunning(true);
    setTimeout(() => {
      const results = runWhatIfSimulation(disruption);
      setWhatIfResults(results);
      setIsWhatIfRunning(false);
    }, 2000);
  };

  const handleWhatIfReset = () => {
    setWhatIfResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/90 border-b border-slate-700/50 shadow-2xl shadow-cyan-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/30">
                <Train className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">AI Train Control</h1>
                <p className="text-xs text-cyan-300 font-medium">Digital Twin Railway System</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center space-x-1 bg-slate-800/60 rounded-3xl p-2 border border-slate-700/50 shadow-lg">
              {tabs.map(tab => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/80'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="text-sm font-bold">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Simulation Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full shadow-lg ${
                  isRunning ? 'bg-emerald-400 animate-pulse shadow-emerald-400/50' : 'bg-red-400 shadow-red-400/50'
                }`} />
                <span className="text-slate-200 text-sm font-medium">
                  {isRunning ? 'Running' : 'Paused'}
                </span>
              </div>
              <button
                onClick={toggleSimulation}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl transition-all duration-200 font-bold shadow-lg hover:scale-105 ${
                  isRunning
                    ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-red-500/30'
                    : 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-emerald-500/30'
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span className="text-sm">
                  {isRunning ? 'Pause' : 'Resume'} Simulation
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Always show KPIs at the top */}
        <KPIDashboard {...kpis} />

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <DigitalTwinMap trains={trains} stations={stations} onSpeedChange={handleSpeedChange} />
            <TrainTimeline 
              trains={trains.map(train => ({
                ...train,
                completionPercent: train.progress
              }))} 
              currentTime={currentTime} 
            />
          </div>
        )}

        {activeTab === 'map' && (
          <DigitalTwinMap trains={trains} stations={stations} onSpeedChange={handleSpeedChange} />
        )}

        {activeTab === 'monitor' && (
          <TrainTimeline 
            trains={trains.map(train => ({
              ...train,
              completionPercent: train.progress
            }))} 
            currentTime={currentTime} 
          />
        )}

        {activeTab === 'ai' && (
          <AIRecommendations
            recommendations={recommendations}
            onAccept={handleAcceptRecommendation}
            onOverride={handleOverrideRecommendation}
            acceptedRecommendations={acceptedRecommendations}
          />
        )}

        {activeTab === 'whatif' && (
          <WhatIfSimulation
            onRunSimulation={handleWhatIfSimulation}
            onReset={handleWhatIfReset}
            isRunning={isWhatIfRunning}
            lastResults={whatIfResults}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/80 backdrop-blur-xl relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-slate-300 text-sm font-medium">
              SIH Problem Statement 25022: AI-Powered Railway Traffic Control System
            </p>
            <div className="flex items-center space-x-4 text-sm text-slate-300 font-medium">
              <span>System Time: {currentTime}min</span>
              <span>•</span>
              <span className="text-emerald-400">ML Engine: Active</span>
              <span>•</span>
              <span className="text-cyan-400">Optimization: Enabled</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;