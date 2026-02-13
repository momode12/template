import type { ReactNode } from 'react';
import { AuthProvider } from '../context/AuthContext';
import '../styles/globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}