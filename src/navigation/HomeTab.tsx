import {Pressable, View} from 'react-native';
import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import DeviceInfo from 'react-native-device-info';
import cls from 'classnames';

import {Text} from '@theme/components';
import {Breakpoint, useBreakpoint} from '@hooks';
import {IS_ANDROID, IS_IOS} from '@config/constants';
import {twMerge} from 'tailwind-merge';
import {FeedScreen} from '@features/feed/screens';
import {WriteScreen} from '@features/write/screens';
import SearchScreen from '@features/search/screens/SearchScreen';
import {UserScreen} from '@features/user/screens';

import {hiddenHeader} from './options';

const Tab = createBottomTabNavigator();

const TabBar = ({state, navigation}: BottomTabBarProps) => {
  const breakpoint = useBreakpoint();
  const getBottomBarHeightByBreakpoint = (breakpoint: Breakpoint) => {
    switch (breakpoint) {
      case 'lg':
        return 100;
      default:
        return IS_ANDROID || (!DeviceInfo.hasNotch() && IS_IOS) ? 64 : 94;
    }
  };

  const getBottomBarPaddingTop = () => {
    return IS_ANDROID || (!DeviceInfo.hasNotch() && IS_IOS)
      ? 'pt-[18px]'
      : 'pt-6';
  };

  return (
    <View
      className="w-full overflow-hidden bg-transparent border-t"
      style={{height: getBottomBarHeightByBreakpoint(breakpoint)}}>
      <View className="flex-1 flex-row justify-center gap-2">
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          return (
            <Pressable
              className={twMerge(
                cls('h-full flex-1', getBottomBarPaddingTop()),
              )}
              key={route.key}
              onPress={() => navigation.navigate(route.name)}>
              <View className="flex-1 items-center">
                <Text
                  className={`${isFocused ? 'text-gray-400' : 'text-inherit'}`}>
                  {route.name}
                </Text>
                {isFocused && (
                  <View className="absolute rounded-lg top-6 w-3 h-0.5 bg-gray-400" />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export const HomeTab = () => (
  <Tab.Navigator
    screenOptions={hiddenHeader}
    initialRouteName="Write"
    tabBar={props => <TabBar {...props} />}>
    <Tab.Screen name="Feed" component={FeedScreen} />
    <Tab.Screen name="Write" component={WriteScreen} />
    <Tab.Screen name="Search" component={SearchScreen} />
    <Tab.Screen name="User" component={UserScreen} />
  </Tab.Navigator>
);
