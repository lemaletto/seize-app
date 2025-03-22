import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {ParamListBase, RouteProp} from '@react-navigation/native';
import React from 'react';
import {View} from 'react-native';

type Props = {
  navigation: BottomTabNavigationProp<ParamListBase, string, undefined>;
  route: RouteProp<ParamListBase>;
};

export const Header = ({navigation, route}: Props) => {
  return <View></View>;
};
