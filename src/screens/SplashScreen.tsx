import React, {useEffect, useState} from 'react';
import {useLazyQuery} from '@apollo/client';
import {View, SafeAreaView, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import tw from 'twrnc';
import {Button, Loader, Text} from '../theme/components';
import {getData} from '../services';
import {useAuthContext, useToast} from '../context';
import {RootNavigationProp} from '../types';
import {GET_ME, GET_VERSION_GUARD} from '../features/user';
import {GetMeQuery, GetVersionGuardQuery} from '../generated';
import {useSplashScreen} from '../features/splashScreen';
import VersionGuard from './VersionGuard';
import DeviceInfo from 'react-native-device-info';
import {CustomBlurView} from '../shared/components';
import {imgs} from '../theme/image';

const SplashScreen = () => {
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
  } = useSplashScreen({onDidAnimated: async () => {}});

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
        navigation.replace('LoginScreen');
        return;
      }
      const {data, error} = await getMe();
      if (!data && error) {
        display('error', 'An Error Occured', 'Your have been disconnected');
        await logout();
        navigation.replace('LoginScreen');
        return;
      }
      await getMe();
      setIsLoggedIn(true);
    })();
  }, [isEndAnimation, isConnectedToInternet]);

  if (getVersionGuardData?.getVersionGuard === false) {
    return <VersionGuard />;
  }

  return (
    <>
      <SafeAreaView style={tw`flex-1 w-full h-full bg-[#030A1F] items-center`}>
        <View style={tw`mt-auto items-center justify-center gap-6`}>
          <Animated.View style={[titleAnimatedStyle]}>
            <Animated.Image
              source={imgs.logo}
              style={[
                logoAnimatedStyle,
                {height: 44, width: 80, transform: [{scale: 1.2}]},
              ]}
            />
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
                  shadowColor: '#ffffff',
                  shadowOffset: {width: 10, height: 10},
                  shadowOpacity: 0.2,
                  shadowRadius: 10,
                  elevation: 20,
                },
              ]}>
              <Text style=" px-10 py-2 border border-white rounded-md">
                Start writing
              </Text>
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

        <View className="mt-auto mb-10">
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
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{gap: 12}} className="w-10/12 justify-center">
            <Text type="dark">Petit probleme de notre côté..</Text>
            <Button
              loading={getVersionGuardLoading}
              variant="outlined"
              text="Retry"
              onPress={async () => {
                const {data} = await getVersionGuard({
                  variables: {
                    version: DeviceInfo.getVersion(),
                  },
                });
                setIsConnectedToInternet(data?.getVersionGuard || false);
              }}
            />
          </View>
        </CustomBlurView>
      )}
    </>
  );
};

export default SplashScreen;
