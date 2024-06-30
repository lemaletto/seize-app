import React from 'react';
import {ActivityIndicatorProps} from 'react-native';
import {ActivityIndicator} from 'react-native';

type Props = {
  className?: string;
} & ActivityIndicatorProps;

export default function Loader({...props}: Props) {
  return <ActivityIndicator color="#fff" {...props} />;
}
