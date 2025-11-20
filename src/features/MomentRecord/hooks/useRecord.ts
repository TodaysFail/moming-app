// 임시 파일입니다.
import { useState } from 'react';

export const useRecord = () => {
  const [isRecording, setIsRecording] = useState(false);
  // Logic for recording moments
  return { isRecording, setIsRecording };
};