// 임시 파일입니다.
import { useState } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Logic for authentication
  return { isAuthenticated, setIsAuthenticated };
};