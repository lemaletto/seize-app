import React from 'react';
import {Pressable, View} from 'react-native';
import {ParamListBase, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

import {Gutter, Icon} from '@theme/components';
import {svgs} from '@theme/components/icons/svgs';

export type Option = {
  rightButton?: {
    icon: keyof typeof svgs;
    onPress: () => void;
  };

  displayBackButton?: boolean;
};

type Props = {
  navigation: StackNavigationProp<ParamListBase, string, undefined>;
  route: RouteProp<ParamListBase>;
  options?: Partial<Option>;
};

export const Header = ({navigation, options}: Props) => {
  return (
    <View className="absolute pt-16 top-0 left-0 z-30 w-full">
      <Gutter>
        <View className="flex-1 flex flex-row items-center justify-between">
          {options?.displayBackButton && (
            <Pressable
              onPress={() => {
                console.log('kakakak');
                navigation.goBack();
              }}>
              <Icon name="chevron_left" size={20} color="#fff" />
            </Pressable>
          )}
          {options?.rightButton && (
            <Pressable onPress={options.rightButton.onPress}>
              <Icon name={options.rightButton.icon} size={20} color="#fff" />
            </Pressable>
          )}
        </View>
      </Gutter>
    </View>
  );
};
