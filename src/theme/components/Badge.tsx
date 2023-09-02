import React from 'react';
import {View} from 'react-native';
import Text from './Text';
import tw from 'twrnc';

type Props = {
  text: string;
  style?: string;
  textStyle?: string;
  state: 'Default' | 'Active';
};
const Badge = ({text, style, state, textStyle}: Props) => {
  return (
    <View
      style={tw`px-2 py-1 ${
        state === 'Active' ? 'bg-[#7D7AFF]' : 'bg-[#f9f9f914]'
      } rounded-xl ${style ?? ''}`}>
      <Text type="mid" style={`text-[12px] ${textStyle ?? ''}`}>
        {text}
      </Text>
    </View>
  );
};
export default Badge;
