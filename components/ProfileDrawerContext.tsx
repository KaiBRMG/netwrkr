import React, { createContext, useContext, useState } from 'react';

type ProfileDrawerContextType = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const ProfileDrawerContext = createContext<ProfileDrawerContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function ProfileDrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ProfileDrawerContext.Provider
      value={{
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </ProfileDrawerContext.Provider>
  );
}

export function useProfileDrawer() {
  return useContext(ProfileDrawerContext);
}
