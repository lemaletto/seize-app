import React, {useCallback, useRef, useState} from 'react';
import {TextInput, TextInputProps, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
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
  className?: string;
  error?: string;
} & Omit<TextInputProps, 'className'>;

const Input = React.forwardRef<any, Props>(
  (
    {
      variant = 'primary',
      title,
      className,
      disabled,
      type = 'text',
      error,
      ...props
    }: Props,
    ref: any,
  ): React.JSX.Element => {
    const [showPassword, setShowPassword] = useState(false);
    const getInputStyle = () => {
      switch (variant) {
        case 'primary':
          return 'bg-[#2424249a] text-[14px] px-3';
        case 'tertiary':
          return 'bg-[#ffffff2d] text-[16px] px-3';
        case 'secondary':
        default:
          return 'bg-transparent text-[20px]';
      }
    };

    const inputRef = ref || useRef<TextInput>(null);

    const focusInput = useCallback(() => {
      inputRef.current?.focus();
    }, []);

    const getFontWeight = () => {
      switch (variant) {
        case 'secondary':
          return '800';
        case 'primary':
        default:
          return '400';
      }
    };

    const getErrorStyle = () => (error ? 'border border-red-400' : '');

    const getDisableStyle = () => (disabled ? 'bg-[#000000e1]' : '');
    return (
      <View>
        {title && (
          <Text
            style={`mb-2 text-sm ${error ? 'text-red-400' : ''}`}
            type="light">
            {title}
          </Text>
        )}
        <View>
          <TextInput
            onPressIn={focusInput}
            ref={inputRef}
            autoCapitalize="none"
            editable={!disabled}
            placeholderTextColor="#ffffff42"
            secureTextEntry={!showPassword && type === 'password'}
            className={`py-2 rounded-md text-white ${getErrorStyle()} 
          ${getInputStyle()} 
          ${getDisableStyle()} 
          ${className || ''}`}
            style={{fontFamily: 'Montserrat', fontWeight: getFontWeight()}}
            {...props}
          />
          {error ? <Text style="text-red-400 mt-1">{error}</Text> : <></>}
          {type === 'password' && (
            <View className="absolute h-full right-3 items-center justify-center">
              <TouchableOpacity
                onPress={() => {
                  setShowPassword(prev => !prev);
                }}>
                <Icon name="eye" size={17} color="#424242" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  },
);

export default Input;
