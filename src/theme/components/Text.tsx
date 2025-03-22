import React from 'react';
import {
  NativeSyntheticEvent,
  NativeTouchEvent,
  Text as RnText,
  TextProps,
} from 'react-native';
import cls from 'classnames';
import {twMerge} from 'tailwind-merge';

type Props = {
  children: React.ReactNode | string;
  onPress?: (e?: NativeSyntheticEvent<NativeTouchEvent>) => void;
} & Omit<TextProps, 'type'>;

export const Text = ({children, className, onPress, ...props}: Props) => {
  return (
    <RnText
      className={twMerge(
        cls('font-primary font-semibold text-gray-800', className),
      )}
      onPress={onPress}
      {...props}>
      {children}
    </RnText>
  );
};
