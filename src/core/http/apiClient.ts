// 임시 파일입니다.
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://api.example.com',
  headers: {
    'Content-Type': 'application/json',
  },
});