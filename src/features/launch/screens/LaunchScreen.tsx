import {useEffect} from 'react';
import {View, SafeAreaView} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {useLazyQuery} from '@apollo/client';
import {useNavigation} from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import {useNetInfo} from '@react-native-community/netinfo';

import {GetMeQuery, GetVersionGuardQuery} from '@generated';
import {Loader, Text} from '@theme/components';
import {getData} from '@services';
import {useAuthContext, useToast} from '@context';
import {GET_ME, GET_VERSION_GUARD} from '@features/user';
import {RootNavigationProp} from '@navigation';

import {NetworkIssue, VersionGuard} from '../components';
import {useLaunchAnimation} from '../hooks';

export const LaunchScreen = () => {
  const {setIsLoggedIn, logout} = useAuthContext();
  const [getMe, {loading: getMeLoading}] = useLazyQuery<GetMeQuery>(GET_ME);
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();

  const {isConnected} = useNetInfo();
  const [
    getVersionGuard,
    {data: getVersionGuardData, loading: getVersionGuardLoading},
  ] = useLazyQuery<GetVersionGuardQuery>(GET_VERSION_GUARD);

  const {
    animateElements,
    mentionAnimatedStyle,
    buttonAnimatedStyle,
    shineAnimatedStyle,
    titleAnimatedStyle,
    isEndAnimation,
    logoAnimatedStyle,
  } = useLaunchAnimation({onDidAnimated: async () => {}});

  useEffect(() => {
    getVersionGuard({
      variables: {
        version: DeviceInfo.getVersion(),
      },
    });
    animateElements();
  }, []);

  useEffect(() => {
    if (!isEndAnimation || !isConnected) {
      return;
    }

    (async () => {
      const token = await getData('token');
      if (!token) {
        navigation.replace('Login');
        return;
      }
      const {data, error} = await getMe();
      if (!data && error) {
        display('error', 'An Error Occured', 'Your have been disconnected');
        await logout();
        navigation.replace('Login');
        return;
      }
      await getMe();
      setIsLoggedIn(true);
    })();
  }, [isEndAnimation, isConnected]);

  return (
    <SafeAreaView className="flex-1 bg-gray-200 justify-center items-center">
      <View style={{gap: 12}}>
        <View style={{gap: 20}}>
          <Animated.View className="relative" style={[buttonAnimatedStyle]}>
            <Animated.View
              className="bg-[#ffffffba] rounded shadow absolute w-3 h-full"
              style={[shineAnimatedStyle]}
            />
            <View className="py-2 border-y w-full flex-col items-center border-gray-800 rounded-md">
              <Text>Start writing</Text>
            </View>
          </Animated.View>
          <Animated.View className="z-20 " style={[mentionAnimatedStyle]}>
            {getMeLoading || getVersionGuardLoading ? (
              <Loader />
            ) : (
              <View className="h-5" />
            )}
          </Animated.View>
        </View>

        <View>
          <Animated.View
            className="items-center flex-row gap-1"
            style={[mentionAnimatedStyle]}>
            <Text>An app from</Text>
            <Text className="text-gray-500">malet</Text>
          </Animated.View>
        </View>
      </View>

      {isConnected === false && <NetworkIssue />}

      {getVersionGuardData?.getVersionGuard === false && <VersionGuard />}
    </SafeAreaView>
  );
};
