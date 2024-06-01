import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import {ActionSheet} from '../theme/components';
import {ActionSheetRef} from 'react-native-actions-sheet';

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
  const [actionSheetComponent, setActionSheetComponent] = useState<ReactNode>(
    <></>,
  );
  const hideActionSheetRef = useRef<() => void | undefined>();
  const actionSheetRef = useRef<ActionSheetRef | null>(null);

  const showActionSheet = (
    component: JSX.Element,
    onClose?: () => void,
    options?: ActionSheetOptions,
  ) => {
    if (onClose) {
      hideActionSheetRef.current = onClose;
    }

    // todo - ?
    if (options) {
    }
    setActionSheetComponent(<>{component}</>);
    actionSheetRef.current?.show();
  };

  const hideActionSheet = () => {
    if (hideActionSheetRef.current) {
      hideActionSheetRef.current();
      hideActionSheetRef.current = undefined;
    }

    actionSheetRef.current?.hide();
    actionSheetRef.current = null;

    setActionSheetComponent(<></>);
  };

  const value = useMemo(
    () => ({
      showActionSheet,
      hideActionSheet,
    }),
    [],
  );

  return (
    <ActionSheetContext.Provider value={value}>
      <ActionSheet ref={actionSheetRef} hideActionSheet={hideActionSheet}>
        <>{actionSheetComponent}</>
      </ActionSheet>
      {children}
    </ActionSheetContext.Provider>
  );
};

export default ActionSheetProvider;

export const useActionSheet = () => useContext(ActionSheetContext);
