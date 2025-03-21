import {useEffect, useState} from 'react';
import {View, SafeAreaView} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {useLazyQuery} from '@apollo/client';
import {useNavigation} from '@react-navigation/native';
import Animated from 'react-native-reanimated';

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
  const [
    getVersionGuard,
    {
      data: getVersionGuardData,
      error: getVersionGuardError,
      loading: getVersionGuardLoading,
    },
  ] = useLazyQuery<GetVersionGuardQuery>(GET_VERSION_GUARD);
  const [isConnectedToInternet, setIsConnectedToInternet] = useState(true);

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
    if (getVersionGuardError) {
      if (getVersionGuardError.message.match(/Network request failed/)) {
        display('error', 'Veuillez essayer plus tard');
        setIsConnectedToInternet(false);
        return;
      }
    }
  }, [getVersionGuardError]);

  useEffect(() => {
    if (!isEndAnimation || !isConnectedToInternet) {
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
  }, [isEndAnimation, isConnectedToInternet]);

  return (
    <>
      <SafeAreaView className="flex-1 bg-black justify-center items-center">
        <View className="gap-5">
          <Animated.View className="relative" style={[buttonAnimatedStyle]}>
            <Animated.View
              className="bg-[#ffffffba] rounded shadow absolute w-3 h-full"
              style={[shineAnimatedStyle]}
            />
            <View className="py-2 border-y w-full border-white rounded-md">
              <Text>Start writing</Text>
            </View>
          </Animated.View>
          <>
            <Animated.View style={[mentionAnimatedStyle]}>
              {getMeLoading || getVersionGuardLoading ? (
                <Loader />
              ) : (
                <View className="h-5" />
              )}
            </Animated.View>
          </>
        </View>

        <View className="absolute bottom-10">
          <Animated.View
            className="items-center flex-row gap-1"
            style={[mentionAnimatedStyle]}>
            <Text>An app from</Text>
            <Text style="text-purple-300">malet</Text>
          </Animated.View>
        </View>
      </SafeAreaView>

      {!isConnectedToInternet && (
        <NetworkIssue
          loading={getVersionGuardLoading}
          onPress={async () => {
            const {data} = await getVersionGuard({
              variables: {
                version: DeviceInfo.getVersion(),
              },
            });
            setIsConnectedToInternet(data?.getVersionGuard || false);
          }}
        />
      )}

      {getVersionGuardData?.getVersionGuard === false && <VersionGuard />}
    </>
  );
};
