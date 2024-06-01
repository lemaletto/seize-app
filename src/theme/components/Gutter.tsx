import React from 'react';
import {View} from 'react-native';
import tw from 'twrnc';

type Props = {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: string;
};

const Gutter = ({children, size = 'md', style}: Props) => {
  const getPaddingSize = () => {
    switch (size) {
      case 'sm':
        return 'mx-2';
      case 'md':
        return 'mx-4';
      case 'lg':
        return 'mx-6';
      case 'xl':
        return 'mx-8';
    }
  };
  return (
    <View style={tw`${getPaddingSize()} h-full ${style || ''}`}>
      {children}
    </View>
  );
};

export default Gutter;
