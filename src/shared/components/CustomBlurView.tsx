import {BlurView, BlurViewProps} from '@react-native-community/blur';
import React from 'react';
import {View} from 'react-native';
import {IS_ANDROID} from '../../config/constants';

type Props = {children: React.ReactNode; className?: string} & Omit<
  BlurViewProps,
  'className'
>;

const CustomBlurView = ({children, className, ...props}: Props) => {
  return IS_ANDROID ? (
    <View className={`${className || ''} bg-black h-full`}>{children}</View>
  ) : (
    <BlurView className={`${className || ''}`} {...props}>
      {children}
    </BlurView>
  );
};

export default CustomBlurView;
