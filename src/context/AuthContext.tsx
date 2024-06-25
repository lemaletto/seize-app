import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import {client} from '../services';
import {removeData} from '../services/asyncStorage';

type ContextProps = {
  isFirstTimeConnected: boolean;
  setIsFirstTimeConnected: React.Dispatch<React.SetStateAction<boolean>>;
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<ContextProps>({
  isFirstTimeConnected: false,
  setIsFirstTimeConnected: () => {},
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  logout: async () => {},
});

const AuthContextProvider = ({children}: {children: ReactNode}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFirstTimeConnected, setIsFirstTimeConnected] = useState(false);

  const logout = async () => {
    await client.clearStore();
    await removeData('token');
    setIsLoggedIn(false);
  };

  const value = useMemo(
    () => ({
      isLoggedIn,
      isFirstTimeConnected,
      setIsLoggedIn,
      setIsFirstTimeConnected,
      logout,
    }),
    [isLoggedIn, isFirstTimeConnected],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContextProvider;

export const useAuthContext = () => useContext(AuthContext);
