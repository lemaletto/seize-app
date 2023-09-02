import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import {ActionSheet} from '../theme/components';

type ActionSheetOptions = {
  height: 'sm' | 'md' | 'xl';
};

type ContextProps = {
  showActionSheet: (
    component: JSX.Element,
    cb?: () => void,
    options?: ActionSheetOptions,
  ) => void;
  hideActionSheet: () => void;
};

const ActionSheetContext = createContext<ContextProps>({
  showActionSheet: () => {},
  hideActionSheet: () => {},
});

const ActionSheetProvider = ({children}: {children: ReactNode}) => {
  const [visible, setVisible] = useState(false);
  const [actionSheetComponent, setActionSheetComponent] = useState<ReactNode>(
    <></>,
  );
  const hideActionSheetRef = useRef<() => void | undefined>();
  const [height, setHeight] = useState<'sm' | 'md' | 'xl'>('md');

  const showActionSheet = (
    component: JSX.Element,
    onClose?: () => void,
    options?: ActionSheetOptions,
  ) => {
    if (onClose) {
      hideActionSheetRef.current = onClose;
    }

    if (options) {
      setHeight(options.height);
    }

    setVisible(true);
    setActionSheetComponent(<>{component}</>);
  };

  const hideActionSheet = () => {
    if (hideActionSheetRef.current) {
      hideActionSheetRef.current();
      hideActionSheetRef.current = undefined;
    }

    setHeight('md');
    setVisible(false);
    setActionSheetComponent(<></>);
  };

  const value = useMemo(
    () => ({
      showActionSheet,
      hideActionSheet,
    }),
    [visible],
  );

  return (
    <ActionSheetContext.Provider value={value}>
      <ActionSheet
        height={height}
        hideActionSheet={hideActionSheet}
        visible={visible}>
        <>{actionSheetComponent}</>
      </ActionSheet>
      {children}
    </ActionSheetContext.Provider>
  );
};

export default ActionSheetProvider;

export const useActionSheet = () => useContext(ActionSheetContext);
