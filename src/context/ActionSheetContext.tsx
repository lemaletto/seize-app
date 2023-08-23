import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import {ActionSheet} from '../theme/components';

type ContextProps = {
  showActionSheet: (component: JSX.Element, cb?: () => void) => void;
  hideActionSheet: () => void;
};

const ActionSheetContext = createContext<ContextProps>({
  showActionSheet: () => {},
  hideActionSheet: () => {},
});

const ActionSheetProvider = ({children}: {children: ReactNode}) => {
  const [visible, setVisible] = useState(false);
  const [actionSheetComponent, setActionSheetComponent] = useState<ReactNode>(
    <></>
  );
  const hideActionSheetRef = useRef<() => void | undefined>();

  const showActionSheet = (component: JSX.Element, onClose?: () => void) => {
    if (onClose) {
      hideActionSheetRef.current = onClose;
    }

    setVisible(true);
    setActionSheetComponent(<>{component}</>);
  };

  const hideActionSheet = () => {
    if (hideActionSheetRef.current) {
      hideActionSheetRef.current();
      hideActionSheetRef.current = undefined;
    }

    setVisible(false);
    setActionSheetComponent(<></>);
  };

  const value = useMemo(
    () => ({
      showActionSheet,
      hideActionSheet,
    }),
    [visible]
  );

  return (
    <ActionSheetContext.Provider value={value}>
      <ActionSheet hideActionSheet={hideActionSheet} visible={visible}>
        <>{actionSheetComponent}</>
      </ActionSheet>
      {children}
    </ActionSheetContext.Provider>
  );
};

export default ActionSheetProvider;

export const useActionSheet = () => useContext(ActionSheetContext);
