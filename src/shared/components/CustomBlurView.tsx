import {BlurView, BlurViewProps} from '@react-native-community/blur';
import React from 'react';
import {Platform, View} from 'react-native';

type Props = {} & BlurViewProps;

const CustomBlurView = ({...props}: Props) => {
  return Platform.OS === 'android' ? (
    <View className="" />
  ) : (
    <BlurView {...props} />
  );
};

export default CustomBlurView;
