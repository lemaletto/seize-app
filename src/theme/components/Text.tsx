import React from 'react';
import {
  NativeSyntheticEvent,
  NativeTouchEvent,
  Text as RnText,
  TextProps,
} from 'react-native';
import tw from 'twrnc';

export type TextDefinitions =
  | 'bold'
  | 'Asar'
  | 'AlexBrush'
  | 'thin'
  | 'light'
  | 'extraLight'
  | 'light'
  | 'regular'
  | 'mid'
  | 'semiBold'
  | 'bold'
  | 'dark';

type Props = {
  style?: string;
  children: React.ReactNode | string;
  type?: `${TextDefinitions}`;
  onPress?: (e?: NativeSyntheticEvent<NativeTouchEvent>) => void;
} & Omit<TextProps, 'style'>;
const Text = ({
  style,
  children,
  type = 'regular',
  onPress,
  ...props
}: Props) => {
  const EXCLUDED_FF = [
    'extraLight',
    'thin',
    'regular',
    'semiBold',
    'dark',
    'bold',
    'mid',
    'light',
  ];
  const getFontWeight = () => {
    switch (type) {
      case 'extraLight':
        return '100';
      case 'thin':
        return '200';

      case 'regular':
        return '500';
      case 'semiBold':
        return '700';
      case 'dark':
        return '800';
      case 'bold':
        return '900';
      case 'mid':
      default:
        return '400';
    }
  };
  return (
    <RnText
      {...props}
      style={tw.style(
        {
          fontFamily: EXCLUDED_FF.includes(type) ? 'Montserrat' : 'Asar',
          fontWeight: getFontWeight(),
        },
        `text-white ${style ? style : ''}`,
      )}
      onPress={onPress}>
      {children}
    </RnText>
  );
};
export default Text;
