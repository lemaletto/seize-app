import React from 'react';
import {
  NativeSyntheticEvent,
  NativeTouchEvent,
  Text as RnText,
  TextProps,
} from 'react-native';
import tw from 'twrnc';

export type TextDefinitions =
  | 'MontserratBold'
  | 'Asar'
  | 'AlexBrush'
  | 'MontserratThin'
  | 'MontserratLight'
  | 'MontserratExtraLight'
  | 'MontserratLight'
  | 'MontserratRegular'
  | 'MontserratMedium'
  | 'MontserratSemiBold'
  | 'MontserratBold'
  | 'MontserratBlack';

type Props = {
  style?: string;
  children: React.ReactNode | string;
  type?: `${TextDefinitions}`;
  onPress?: (e?: NativeSyntheticEvent<NativeTouchEvent>) => void;
} & Omit<TextProps, 'style'>;
const Text = ({
  style,
  children,
  type = 'MontserratRegular',
  onPress,
  ...props
}: Props) => {
  return (
    <RnText
      {...props}
      style={tw.style(
        type ? {fontFamily: type} : {},
        `text-white ${style ? style : ''}`
      )}
      onPress={onPress}
    >
      {children}
    </RnText>
  );
};
export default Text;
