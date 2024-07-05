import {BlurView, BlurViewProps} from '@react-native-community/blur';
import React from 'react';
import {Platform, View} from 'react-native';

type Props = {children: React.ReactNode; className?: string} & Omit<
  BlurViewProps,
  'className'
>;

const CustomBlurView = ({children, className, ...props}: Props) => {
  return Platform.OS === 'android' ? (
    <View className={`${className || ''} bg-black h-full`}>{children}</View>
  ) : (
    <BlurView className={`${className || ''}`} {...props}>
      {children}
    </BlurView>
  );
};

export default CustomBlurView;
