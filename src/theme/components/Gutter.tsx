import React from 'react';
import {View} from 'react-native';
import tw from 'twrnc';

export type GutterSize = 'sm' | 'md' | 'lg' | 'xl';

type Props = {
  children: React.ReactNode;
  size?: GutterSize;
  style?: string;
};

export const getGutterPaddingSize = (size: GutterSize) => {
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

const Gutter = ({children, size = 'md', style}: Props) => {
  return (
    <View style={tw`${getGutterPaddingSize(size)} h-full ${style || ''}`}>
      {children}
    </View>
  );
};

export default Gutter;
