// import React, {
//   ReactNode,
//   createContext,
//   useContext,
//   useMemo,
//   useRef,
//   useState,
// } from 'react';

// import {ActionSheet} from '../theme/components';

// type ActionSheetOptions = {
//   height?: string[];
// };

// type ContextProps = {
//   showActionSheet: (
//     ref: BottomSheetModal | null,
//     component: React.JSX.Element,
//     cb?: () => void,
//     options?: ActionSheetOptions,
//   ) => void;
//   hideActionSheet: () => void;
// };

// const ActionSheetContext = createContext<ContextProps>({
//   showActionSheet: () => {},
//   hideActionSheet: () => {},
// });

// export const ActionSheetProvider = ({children}: {children: ReactNode}) => {
//   const [actionSheetComponent, setActionSheetComponent] = useState<ReactNode>(
//     <></>,
//   );
//   const hideActionSheetRef = useRef<() => void | undefined>(undefined);
//   const actionSheetRef = useRef<BottomSheetModal | null>(null);
//   const [snapPosition, setSnapPosition] = useState<string[] | undefined>();

//   const showActionSheet = (
//     // todo - remove this, not working
//     ref: BottomSheetModal | null,
//     component: React.ReactElement,
//     onClose?: () => void,
//     options?: ActionSheetOptions,
//   ) => {
//     setActionSheetComponent(component);
//     if (onClose) {
//       hideActionSheetRef.current = onClose;
//     }

//     ref = actionSheetRef.current;

//     if (options?.height) {
//       setSnapPosition(options.height);
//     }

//     ref?.present();
//   };

//   const hideActionSheet = () => {
//     if (hideActionSheetRef.current) {
//       hideActionSheetRef.current();
//       hideActionSheetRef.current = undefined;
//     }

//     actionSheetRef.current?.close();
//     actionSheetRef.current = null;

//     setSnapPosition(undefined);
//     setActionSheetComponent(<></>);
//   };

//   const value = useMemo(
//     () => ({
//       showActionSheet,
//       hideActionSheet,
//     }),
//     [],
//   );

//   return (
//     <ActionSheetContext.Provider value={value}>
//       <ActionSheet
//         ref={actionSheetRef}
//         hideActionSheet={hideActionSheet}
//         snapPosition={snapPosition}>
//         <>{actionSheetComponent}</>
//       </ActionSheet>
//       {children}
//     </ActionSheetContext.Provider>
//   );
// };

// export const useActionSheet = () => useContext(ActionSheetContext);
