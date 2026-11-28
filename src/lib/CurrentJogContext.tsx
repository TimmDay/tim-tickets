'use client';

import { createContext, ReactNode, useContext, useState } from 'react';

interface CurrentJogContextValue {
  currentJogId: string | null;
  setCurrentJogId: (jogId: string | null) => void;
}

const CurrentJogContext = createContext<CurrentJogContextValue | null>(null);

export function CurrentJogProvider({ children }: { children: ReactNode }) {
  const [currentJogId, setCurrentJogId] = useState<string | null>(null);
  return (
    <CurrentJogContext.Provider value={{ currentJogId, setCurrentJogId }}>
      {children}
    </CurrentJogContext.Provider>
  );
}

export function useCurrentJog(): CurrentJogContextValue {
  const context = useContext(CurrentJogContext);
  if (!context) throw new Error('useCurrentJog must be used within a CurrentJogProvider');
  return context;
}
