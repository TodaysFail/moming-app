// 임시 파일입니다.
import { useState } from 'react';

export const useDraw = () => {
  const [canDraw, setCanDraw] = useState(false);
  // Logic for drawing moments
  return { canDraw, setCanDraw };
};