import React, {useEffect} from 'react';
import {useLazyQuery} from '@apollo/client';
import {View, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import tw from 'twrnc';
import {Button, Text} from '../theme/components';
import {getData} from '../services';
import {useAuthContext, useToast} from '../context';
import {RootNavigationProp} from '../types';
import {GET_ME} from '../features/user';
import {GetMeQuery} from '../generated';
import {useSplashScreen} from '../features/splashScreen';
import VersionGuard from './VersionGuard';

const SplashScreen = () => {
  const VERSION = 2;

  const {setIsLoggedIn, logout} = useAuthContext();
  // ! temp fix error handling
  const [getMe] = useLazyQuery<GetMeQuery>(GET_ME, {errorPolicy: 'all'});
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();

  const didAnimated = async () => {
    const token = await getData('token');
    if (!token) return;
    const {data, error} = await getMe();
    if (!data && error) {
      display('error', 'An Error Occured', 'Your have been disconnected');
      return await logout();
    }
    await getMe();
    setIsLoggedIn(true);
  };

  const {
    animateElements,
    mentionAnimatedStyle,
    buttonAnimatedStyle,
    shineAnimatedStyle,
    titleAnimatedStyle,
  } = useSplashScreen({onDidAnimated: didAnimated});

  useEffect(() => {
    (() => {
      animateElements();
    })();
  }, []);

  if (VERSION <= 1) {
    return <VersionGuard />;
  }

  return (
    <SafeAreaView style={tw`flex-1 w-full h-full bg-[#060815] items-center`}>
      <View style={tw`mt-auto items-center justify-center gap-6`}>
        <Animated.View style={[titleAnimatedStyle]}>
          <Text type="semiBold" style="text-[40px]">
            Seize
          </Text>
        </Animated.View>
        <Animated.View style={[buttonAnimatedStyle, tw`overflow-hidden`]}>
          <Animated.View
            style={[
              shineAnimatedStyle,
              tw`bg-[#ffffffba] rounded shadow absolute w-3 h-full`,
            ]}
          />
          <View
            style={[
              {
                shadowColor: '#615eff',
                shadowOffset: {width: 0, height: 0},
                shadowOpacity: 1,
                shadowRadius: 3,
              },
              tw`w-7/12`,
            ]}>
            <Button
              variant="outlined"
              style="w-full"
              onPress={() => navigation.replace('LoginScreen')}
              text="Start writing"
            />
          </View>
        </Animated.View>
      </View>

      <View style={tw`mt-auto`}>
        <Animated.View
          style={[mentionAnimatedStyle, tw` items-center flex-row gap-1`]}>
          <Text>An app from</Text>
          <Text style="text-purple-300">malet</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
