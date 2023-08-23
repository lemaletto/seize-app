import React from 'react';
import {IconType, Icon as RNIcon} from 'react-native-elements/dist/icons/Icon';
import tw from 'twrnc';
import {IconVariant} from './iconDefinition';

type Props = {
  name: keyof typeof IconVariant;
  style?: string;
  size?: number;
  color?: string;
  type?: `${IconType}`;
};
const Icon = ({name = 'bell', style, size = 20, color = '#d1d1d1'}: Props) => {
  return (
    <RNIcon
      type={name ? IconVariant[name].type : 'antdesign'}
      name={name ? IconVariant[name].name : 'caretup'}
      size={size}
      color={color}
      style={tw.style(`${style ? style : ''}`)}
    />
  );
};

export default Icon;
