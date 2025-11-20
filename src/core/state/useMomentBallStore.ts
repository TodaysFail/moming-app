// 임시 파일입니다.
import { create } from 'zustand';

interface MomentBallState {
  ballCount: number;
  addBall: (amount: number) => void;
  removeBall: (amount: number) => void;
}

export const useMomentBallStore = create<MomentBallState>((set) => ({
  ballCount: 0,
  addBall: (amount) => set((state) => ({ ballCount: state.ballCount + amount })),
  removeBall: (amount) => set((state) => ({ ballCount: state.ballCount - amount })),
}));