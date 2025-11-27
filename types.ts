export interface CandleProps {
  isLit: boolean;
  onExtinguish?: () => void;
  age: number;
}

export interface AudioState {
  isListening: boolean;
  volume: number;
  permissionDenied: boolean;
}