export interface HistoryEvent {
  id: string;
  type: 'FALL' | 'ALERT' | 'CANCEL' | 'SYSTEM';
  title: string;
  severity: 'High' | 'Medium' | 'Low' | 'Info';
  location: string;
  timestamp: string;
  icon: string;
}

export interface SensorReading {
  timestamp: number;
  x: number;
  y: number;
  z: number;
}