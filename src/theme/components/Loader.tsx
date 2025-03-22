import React from 'react';
import {ActivityIndicatorProps} from 'react-native';
import {ActivityIndicator} from 'react-native';

type Props = {
  className?: string;
} & ActivityIndicatorProps;

export const Loader = ({...props}: Props) => {
  return <ActivityIndicator color="#000" {...props} />;
};
