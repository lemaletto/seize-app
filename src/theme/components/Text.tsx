import React from 'react';
import {
  NativeSyntheticEvent,
  NativeTouchEvent,
  Text as RnText,
  StyleProp,
  TextProps,
  TextStyle,
} from 'react-native';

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
  shadow?: boolean;
  onPress?: (e?: NativeSyntheticEvent<NativeTouchEvent>) => void;
} & Omit<TextProps, 'style'>;
const Text = ({
  style,
  children,
  type = 'regular',
  shadow,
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

  const getStyle = (): StyleProp<TextStyle> => {
    let st = {};
    if (shadow) {
      st = {
        ...st,
        textShadowColor: 'rgba(255, 255, 255, 0.546)',
        textShadowOffset: {width: 0, height: 1},
        textShadowRadius: 7,
      };
    }
    return {
      ...st,
      fontFamily: EXCLUDED_FF.includes(type) ? 'Montserrat' : 'Asar',
      fontWeight: getFontWeight(),
    };
  };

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
      style={getStyle()}
      className={`text-white ${style || ''}`}
      onPress={onPress}
      {...props}>
      {children}
    </RnText>
  );
};
export default Text;
