import { useState, useEffect, useRef } from 'react';

interface Train {
  id: string;
  type: 'Express' | 'Local' | 'Goods';
  position: number;
  status: 'moving' | 'waiting' | 'delayed' | 'issue';
  currentSection: string;
  delay: number;
  progress: number;
  startTime: number;
  endTime: number;
  currentTime: number;
  platformStatus: string;
  speed: number;
  predictedDelay: number;
}

interface Station {
  name: string;
  position: number;
  platformsUsed: number;
  totalPlatforms: number;
  congested: boolean;
}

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

export const useTrainSimulation = () => {
  const [isRunning, setIsRunning] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [acceptedRecommendations, setAcceptedRecommendations] = useState<string[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initial train data
  const [trains, setTrains] = useState<Train[]>([
    {
      id: 'T001',
      type: 'Express',
      position: 15,
      status: 'moving',
      currentSection: 'Chennai-Gudur',
      delay: 0,
      progress: 25,
      startTime: 0,
      endTime: 120,
      currentTime: 30,
      platformStatus: 'In Transit',
      speed: 1.2,
      predictedDelay: 2
    },
    {
      id: 'T002',
      type: 'Local',
      position: 45,
      status: 'waiting',
      currentSection: 'Gudur-Nellore',
      delay: 5,
      progress: 60,
      startTime: 10,
      endTime: 150,
      currentTime: 72,
      platformStatus: 'Waiting at Nellore',
      speed: 0,
      predictedDelay: 8
    },
    {
      id: 'T003',
      type: 'Goods',
      position: 75,
      status: 'moving',
      currentSection: 'Nellore-Ongole',
      delay: 0,
      progress: 80,
      startTime: 20,
      endTime: 180,
      currentTime: 144,
      platformStatus: 'In Transit',
      speed: 0.8,
      predictedDelay: 0
    },
    {
      id: 'T004',
      type: 'Express',
      position: 5,
      status: 'delayed',
      currentSection: 'Chennai-Gudur',
      delay: 12,
      progress: 10,
      startTime: 15,
      endTime: 135,
      currentTime: 27,
      platformStatus: 'Delayed at Chennai',
      speed: 0.5,
      predictedDelay: 15
    },
    {
      id: 'T005',
      type: 'Local',
      position: 90,
      status: 'moving',
      currentSection: 'Ongole-Vijayawada',
      delay: 0,
      progress: 95,
      startTime: 5,
      endTime: 125,
      currentTime: 119,
      platformStatus: 'Approaching Vijayawada',
      speed: 1.0,
      predictedDelay: 0
    }
  ]);

  const [stations] = useState<Station[]>([
    { name: 'Chennai', position: 0, platformsUsed: 2, totalPlatforms: 4, congested: false },
    { name: 'Gudur', position: 25, platformsUsed: 1, totalPlatforms: 3, congested: false },
    { name: 'Nellore', position: 50, platformsUsed: 3, totalPlatforms: 3, congested: true },
    { name: 'Ongole', position: 75, platformsUsed: 1, totalPlatforms: 2, congested: false },
    { name: 'Vijayawada', position: 100, platformsUsed: 2, totalPlatforms: 5, congested: false }
  ]);

  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 'rec1',
      type: 'hold',
      title: 'Hold Local T002 at Nellore',
      description: 'Allow Express T001 priority passage to reduce overall system delay',
      confidence: 85,
      impact: 'high',
      estimatedImprovement: '8 min reduction in total delay',
      trainIds: ['T001', 'T002']
    },
    {
      id: 'rec2',
      type: 'diversion',
      title: 'Divert Goods T003 to alternate track',
      description: 'Use parallel goods line to prevent Express T004 further delays',
      confidence: 72,
      impact: 'medium',
      estimatedImprovement: '12% throughput increase',
      trainIds: ['T003', 'T004']
    }
  ]);

  // ML Prediction simulation
  const predictDelay = (train: Train): number => {
    // Mock ML prediction based on train type, time, and congestion
    const baseDelay = Math.random() * 10;
    const typeMultiplier = train.type === 'Express' ? 0.8 : train.type === 'Local' ? 1.0 : 1.2;
    const congestionMultiplier = train.status === 'waiting' ? 1.5 : 1.0;
    
    return Math.round(baseDelay * typeMultiplier * congestionMultiplier);
  };

  // Optimization engine simulation
  const optimizeTrainSchedule = (trains: Train[]): Train[] => {
    return trains.map(train => {
      let newStatus = train.status;
      let newDelay = train.delay;
      let newSpeed = train.speed;

      // Simple optimization logic
      if (train.status === 'waiting' && Math.random() > 0.7) {
        newStatus = 'moving';
        newSpeed = train.type === 'Express' ? 1.2 : train.type === 'Local' ? 1.0 : 0.8;
      }

      if (train.delay > 10 && Math.random() > 0.8) {
        newDelay = Math.max(0, train.delay - 2); // AI optimization reduces delay
      }

      return {
        ...train,
        status: newStatus,
        delay: newDelay,
        speed: newSpeed,
        predictedDelay: predictDelay(train)
      };
    });
  };

  // Main simulation loop
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => prev + 1);
        
        setTrains(prevTrains => {
          const updatedTrains = prevTrains.map(train => {
            let newPosition = train.position;
            let newProgress = train.progress;
            let newCurrentTime = train.currentTime;
            let newStatus = train.status;
            let newPlatformStatus = train.platformStatus;

            if (train.status === 'moving') {
              newPosition = Math.min(100, train.position + train.speed * 0.5);
              newProgress = Math.min(100, (newPosition / 100) * 100);
              newCurrentTime = train.currentTime + 1;

              // Update section based on position
              if (newPosition < 25) {
                train.currentSection = 'Chennai-Gudur';
              } else if (newPosition < 50) {
                train.currentSection = 'Gudur-Nellore';
              } else if (newPosition < 75) {
                train.currentSection = 'Nellore-Ongole';
              } else {
                train.currentSection = 'Ongole-Vijayawada';
              }

              // Random status changes for realism
              if (Math.random() > 0.95) {
                newStatus = Math.random() > 0.5 ? 'waiting' : 'moving';
                newPlatformStatus = newStatus === 'waiting' ? 'Waiting at Station' : 'In Transit';
              }
            }

            return {
              ...train,
              position: newPosition,
              progress: newProgress,
              currentTime: newCurrentTime,
              status: newStatus,
              platformStatus: newPlatformStatus
            };
          });

          // Apply optimization periodically
          if (currentTime % 10 === 0) {
            return optimizeTrainSchedule(updatedTrains);
          }

          return updatedTrains;
        });
      }, 2000); // Update every 2 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, currentTime]);

  // Calculate KPIs
  const kpis = {
    trainsMoving: trains.filter(t => t.status === 'moving').length,
    averageDelay: Math.round(trains.reduce((sum, t) => sum + t.delay, 0) / trains.length),
    delayedTrains: trains.filter(t => t.delay > 0).length,
    heldTrains: trains.filter(t => t.status === 'waiting').length,
    platformUsage: Math.round(stations.reduce((sum, s) => sum + (s.platformsUsed / s.totalPlatforms), 0) / stations.length * 100),
    blockedSections: stations.filter(s => s.congested).length
  };

  const toggleSimulation = () => {
    setIsRunning(!isRunning);
  };

  const handleAcceptRecommendation = (id: string) => {
    setAcceptedRecommendations(prev => [...prev, id]);
    setRecommendations(prev => prev.filter(rec => rec.id !== id));
    // Apply the recommendation logic here
    console.log('Accepted recommendation:', id);
  };

  const handleOverrideRecommendation = (id: string) => {
    setRecommendations(prev => prev.filter(rec => rec.id !== id));
    console.log('Overridden recommendation:', id);
  };

  const handleSpeedChange = (trainId: string, newSpeed: number) => {
    setTrains(prevTrains => 
      prevTrains.map(train => 
        train.id === trainId 
          ? { ...train, speed: Math.max(0.1, Math.min(3.0, newSpeed)) }
          : train
      )
    );
  };

  const runWhatIfSimulation = (disruption: any) => {
    // Simulate disruption impact
    setTrains(prevTrains => {
      return prevTrains.map(train => {
        if (disruption.target === train.id || disruption.target.includes(train.currentSection)) {
          return {
            ...train,
            delay: train.delay + disruption.severity,
            status: 'delayed' as const
          };
        }
        return train;
      });
    });

    return {
      affectedTrains: Math.ceil(trains.length * 0.6),
      totalDelayIncrease: disruption.severity * 2,
      alternativeRoutes: 3,
      throughputImpact: Math.round(disruption.severity / 2)
    };
  };

  return {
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
  };
};