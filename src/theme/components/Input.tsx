import React from 'react';
import {TextInput, TextInputProps, View} from 'react-native';
import tw from 'twrnc';
import Text from './Text';

enum InputVariant {
  primary = 'primary',
  secondary = 'secondary',
  tertiary = 'tertiary',
}
type Props = {
  title?: string;
  type?: 'password' | 'text';
  variant?: `${InputVariant}`;
  style?: string;
} & Omit<TextInputProps, 'style'>;

const Input = ({
  variant = 'primary',
  title,
  style,
  type = 'text',
  ...props
}: Props) => {
  const getInputStyle = () => {
    switch (variant) {
      case 'primary':
        return 'bg-[#2424249a] text-[16px] px-3';
      case 'tertiary':
        return 'bg-[#ffffff2d] text-[16px] px-3';
      case 'secondary':
      default:
        return 'bg-transparent text-[20px]';
    }
  };

  const getFontFamily = () => {
    switch (variant) {
      case 'secondary':
        return 'MontserratBold';
      case 'primary':
      default:
        return 'MontserratMedium';
    }
  };

  return (
    <View>
      {title && (
        <Text style={`mb-2 text-sm `} type="MontserratLight">
          {title}
        </Text>
      )}
      <TextInput
        autoCapitalize="none"
        placeholderTextColor="#ffffff42"
        secureTextEntry={type === 'password'}
        style={tw.style(
          {fontFamily: getFontFamily()},
          `${getInputStyle()} py-2 rounded-md text-white ${style || ''}`
        )}
        {...props}
      />
    </View>
  );
};

export default Input;
