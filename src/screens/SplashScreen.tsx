import React, {useEffect} from 'react';
import {View, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {Button, Text} from '../theme/components';
import {getData} from '../services';
import {useAuthContext} from '../context';
import {RootNavigationProp} from '../types';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';

const SplashScreen = () => {
  const {setIsLoggedIn} = useAuthContext();
  const navigation = useNavigation<RootNavigationProp>();

  useEffect(() => {
    (async () => {
      // todo - animate splashscreen here
      const token = await getData('token');
      if (token) {
        setIsLoggedIn(true);
        navigation.replace('HomeScreen');
      }
    })();
  }, []);

  return (
    <SafeAreaView style={tw`flex-1 w-full h-full bg-[#060815] items-center`}>
      <View style={tw`mt-auto items-center justify-center gap-6`}>
        <Animated.View entering={FadeIn} exiting={FadeOut}>
          <Text type="semiBold" style="text-[40px]">
            Seize
          </Text>
        </Animated.View>
        <Animated.View entering={FadeIn} exiting={FadeOut}>
          <Button
            variant="outlined"
            style="w-7/12"
            onPress={() => navigation.replace('LoginScreen')}
            text="Start writing"
          />
        </Animated.View>
      </View>

      <View style={tw`mt-auto`}>
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={tw` items-center flex-row gap-1`}>
          <Text>An app from</Text>
          <Text style="text-purple-300">malet</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
