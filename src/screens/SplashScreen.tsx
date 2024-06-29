import React, {useEffect, useState} from 'react';
import {useLazyQuery} from '@apollo/client';
import {View, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import tw from 'twrnc';
import {Button, Text} from '../theme/components';
import {getData} from '../services';
import {useAuthContext, useToast} from '../context';
import {RootNavigationProp} from '../types';
import {GET_ME, GET_VERSION_GUARD} from '../features/user';
import {GetMeQuery, GetVersionGuardQuery} from '../generated';
import {useSplashScreen} from '../features/splashScreen';
import VersionGuard from './VersionGuard';
import {BlurView} from '@react-native-community/blur';
import DeviceInfo from 'react-native-device-info';
import {CustomBlurView} from '../shared/components';

const SplashScreen = () => {
  const {setIsLoggedIn, logout} = useAuthContext();
  const [getMe] = useLazyQuery<GetMeQuery>(GET_ME);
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

  useEffect(() => {
    (async () => {
      await getVersionGuard({
        variables: {
          version: DeviceInfo.getVersion(),
        },
      });
    })();
  }, []);

  useEffect(() => {
    if (getVersionGuardError) {
      if (getVersionGuardError.message.match(/Network request failed/)) {
        display('error', 'Check your internet connection');
        setIsConnectedToInternet(false);
        return;
      }
    }
  }, [getVersionGuardError]);

  useEffect(() => {
    if (getVersionGuardData?.getVersionGuard) {
      setIsConnectedToInternet(true);
      if (isEndAnimation) {
        navigation.replace('LoginScreen');
      }
    }
  }, [getVersionGuardData]);

  const didAnimated = async () => {
    const {data: getVersionGuard2} = await getVersionGuard({
      variables: {
        version: DeviceInfo.getVersion(),
      },
    });
    if (!getVersionGuard2?.getVersionGuard) {
      return;
    }
    const token = await getData('token');
    if (!token) {
      navigation.replace('LoginScreen');
      return;
    }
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
    isEndAnimation,
  } = useSplashScreen({onDidAnimated: didAnimated});

  useEffect(() => {
    (() => {
      animateElements();
    })();
  }, []);

  if (getVersionGuardData?.getVersionGuard === false) {
    return <VersionGuard />;
  }

  return (
    <>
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
              <Text style="w-full px-10 py-2 border border-r-0 border-white rounded-md">
                Start writing
              </Text>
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
      {!isConnectedToInternet && (
        <CustomBlurView
          blurAmount={10}
          style={{gap: 16}}
          className="items-center absolute w-full h-full top-0 justify-center px-10">
          <Text style="w-full">Vous n'êtes pas connecté à internet..</Text>
          <Button
            loading={getVersionGuardLoading}
            variant="outlined"
            text="Retry"
            onPress={() =>
              getVersionGuard({
                variables: {
                  version: DeviceInfo.getVersion(),
                },
              })
            }
          />
        </CustomBlurView>
      )}
    </>
  );
};

export default SplashScreen;
