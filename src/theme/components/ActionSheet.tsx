import React, {forwardRef, useCallback, useMemo} from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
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
        <BottomSheetBackdrop {...props} pressBehavior="close" />
      ),
      [],
    );

    return (
      <BottomSheetModal
        backgroundStyle={{backgroundColor: 'transparent'}}
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        onDismiss={hideActionSheet}
        backdropComponent={renderBackdrop}
        keyboardBehavior="extend">
        {/* <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{flex: 1}}> */}
        <BottomSheetView>
          <BlurView blurAmount={0} style={tw`rounded-lg`}>
            <Gutter>
              <View style={tw`flex-1 pt-10 mb-[${bottom}px]`}>{children}</View>
            </Gutter>
          </BlurView>
        </BottomSheetView>
        {/* </KeyboardAvoidingView> */}
      </BottomSheetModal>
    );
  },
);

export default ActionSheetComponent;
