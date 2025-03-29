// import React, {forwardRef, useCallback, useMemo} from 'react';
// import {View} from 'react-native';
// import {
//   BottomSheetBackdrop,
//   BottomSheetBackdropProps,
//   BottomSheetModal,
//   BottomSheetView,
// } from '@gorhom/bottom-sheet';
// import {useSafeAreaInsets} from 'react-native-safe-area-context';
// import {Gutter} from './Gutter';

// type Props = {
//   children: React.ReactNode;
//   hideActionSheet: () => void;
//   snapPosition?: string[];
// };

// export const ActionSheet = forwardRef(
//   (
//     {children, snapPosition = ['50%', '80%'], hideActionSheet}: Props,
//     ref: any,
//   ) => {
//     const snapPoints = useMemo(() => snapPosition, [snapPosition]);

//     const {bottom} = useSafeAreaInsets();

//     const renderBackdrop = useCallback(
//       (props: BottomSheetBackdropProps) => (
//         <BottomSheetBackdrop
//           pressBehavior="close"
//           appearsOnIndex={0}
//           disappearsOnIndex={-1}
//           {...props}
//         />
//       ),
//       [],
//     );

//     return (
//       <BottomSheetModal
//         backgroundStyle={{backgroundColor: 'transparent'}}
//         ref={ref}
//         snapPoints={snapPoints}
//         handleIndicatorStyle={{backgroundColor: 'white'}}
//         keyboardBehavior="extend"
//         onDismiss={hideActionSheet}
//         backdropComponent={renderBackdrop}>
//         <BottomSheetView>
//           <Gutter>
//             <View className={`flex-1 pt-10 mb-[${bottom}px]`}>{children}</View>
//           </Gutter>
//         </BottomSheetView>
//       </BottomSheetModal>
//     );
//   },
// );
