// 임시 파일입니다.
import { useState } from 'react';

export const useArchive = () => {
  const [archives, setArchives] = useState([]);
  // Logic for managing archives
  return { archives, setArchives };
};