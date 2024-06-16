import React, {useState} from 'react';
import {TextInput, TextInputProps, View, TouchableOpacity} from 'react-native';
import tw from 'twrnc';
import Text from './Text';
import Icon from './icons/Icon';

enum InputVariant {
  primary = 'primary',
  secondary = 'secondary',
  tertiary = 'tertiary',
}
type Props = {
  ref?: any;
  title?: string;
  type?: 'password' | 'text';
  variant?: `${InputVariant}`;
  disabled?: boolean;
  style?: string;
  error?: boolean;
} & Omit<TextInputProps, 'style'>;

const Input = React.forwardRef<any, Props>(
  (
    {
      variant = 'primary',
      title,
      style,
      disabled,
      type = 'text',
      error,
      ...props
    }: Props,
    ref,
  ): JSX.Element => {
    const [showPassword, setShowPassword] = useState(false);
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

    const getFontWeight = () => {
      switch (variant) {
        case 'secondary':
          return '800';
        case 'primary':
        default:
          return '400';
      }
    };

    return (
      <View>
        {title && (
          <Text
            style={`mb-2 text-sm ${error ? 'text-red-400' : ''}`}
            type="light">
            {title}
          </Text>
        )}
        <TextInput
          ref={ref}
          autoCapitalize="none"
          editable={!disabled}
          placeholderTextColor="#ffffff42"
          secureTextEntry={!showPassword && type === 'password'}
          style={tw.style(
            {fontFamily: 'Montserrat', fontWeight: getFontWeight()},
            `${getInputStyle()} ${
              disabled ? 'bg-[#000000e1]' : ''
            } py-2 rounded-md text-white ${style || ''} ${
              error ? 'border border-red-400' : ''
            }`,
          )}
          {...props}
        />
        {type === 'password' && (
          <View
            style={tw`absolute right-2 bottom-0.5 items-center justify-center w-10 h-1/2`}>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                setShowPassword(prev => !prev);
              }}>
              <Icon name="eye" size={17} color="#424242" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  },
);

export default Input;
