import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import Toast, {ToastType} from '../theme/components/Toast';
import {trigger} from 'react-native-haptic-feedback';

type ContextProps = {
  display: (type: ToastType, title: string, message?: string) => void;
};

const ToastContext = createContext<ContextProps>({
  display: (type: ToastType) => {},
});

const ToastContextProvider = ({children}: {children: ReactNode}) => {
  const [toastComponent, setToastComponent] = useState<ReactNode>(<></>);

  const display = (type: ToastType, title: string, message?: string) => {
    trigger('impactLight', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: true,
    });
    setToastComponent(<Toast type={type} title={title} message={message} />);

    setTimeout(() => {
      setToastComponent(<></>);
    }, 2500);
  };

  const value = useMemo(
    () => ({
      display,
    }),
    [toastComponent],
  );

  return (
    <ToastContext.Provider value={value}>
      {toastComponent}
      {children}
    </ToastContext.Provider>
  );
};

export default ToastContextProvider;

export const useToast = () => useContext(ToastContext);
