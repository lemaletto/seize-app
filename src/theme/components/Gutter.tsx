import React from 'react';
import {View, ViewProps} from 'react-native';
import {twMerge} from 'tailwind-merge';
import cls from 'classnames';

type Props = {
  children: React.ReactNode;
} & ViewProps;

export const Gutter = ({children, className, ...props}: Props) => {
  console.log({className}, 'iciciccici');
  return (
    <View
      className={twMerge(cls('flex-1 sm:px-2 md:px-4 lg:px-6', className))}
      {...props}>
      {children}
    </View>
  );
};
