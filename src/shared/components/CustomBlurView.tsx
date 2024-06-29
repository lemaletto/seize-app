import {BlurView, BlurViewProps} from '@react-native-community/blur';
import React from 'react';
import {Platform, View} from 'react-native';

type Props = {children: React.ReactNode} & BlurViewProps;

const CustomBlurView = ({children, ...props}: Props) => {
  return Platform.OS === 'android' ? (
    <View className=" bg-black h-full">{children}</View>
  ) : (
    <BlurView {...props}>{children}</BlurView>
  );
};

export default CustomBlurView;
