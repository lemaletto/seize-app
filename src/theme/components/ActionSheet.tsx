import React, {forwardRef, useCallback, useMemo} from 'react';
import {View} from 'react-native';
import tw from 'twrnc';
import Gutter from './Gutter';
import {BlurView} from '@react-native-community/blur';
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {CustomBlurView} from '../../shared/components';

type Props = {
  children: JSX.Element;
  hideActionSheet: () => void;
  snapPosition?: string[];
};

const ActionSheetComponent = forwardRef(
  (
    {children, snapPosition = ['50%', '80%'], hideActionSheet}: Props,
    ref: any,
  ) => {
    const snapPoints = useMemo(() => snapPosition, [snapPosition]);

    const {bottom} = useSafeAreaInsets();

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          pressBehavior="close"
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          {...props}
        />
      ),
      [],
    );

    return (
      <BottomSheetModal
        backgroundStyle={{backgroundColor: 'transparent'}}
        ref={ref}
        snapPoints={snapPoints}
        handleIndicatorStyle={tw`bg-white`}
        keyboardBehavior="extend"
        onDismiss={hideActionSheet}
        backdropComponent={renderBackdrop}>
        <BottomSheetView>
          <CustomBlurView blurAmount={0} className="rounded-lg ">
            <Gutter>
              <View style={tw`flex-1 pt-10 mb-[${bottom}px]`}>{children}</View>
            </Gutter>
          </CustomBlurView>
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

export default ActionSheetComponent;
