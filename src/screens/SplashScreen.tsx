import React, {useEffect} from 'react';
import {View, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {Button, Text} from '../theme/components';
import {getData} from '../services';
import {useAuthContext} from '../context';
import {RootNavigationProp} from '../types';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

const SplashScreen = () => {
  const {setIsLoggedIn} = useAuthContext();
  const navigation = useNavigation<RootNavigationProp>();

  const titleShadowValue = useSharedValue(0);
  const buttonShadowValue = useSharedValue(0);
  const mentionShadowValue = useSharedValue(0);

  const titleValue = useSharedValue(-10);
  const buttonValue = useSharedValue(-10);
  const mentionValue = useSharedValue(-10);
  const shineValue = useSharedValue(-100);

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: titleValue.value}],
    opacity: titleShadowValue.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: buttonValue.value}],
    opacity: buttonShadowValue.value,
  }));

  const mentionAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: mentionValue.value}],
    opacity: mentionShadowValue.value,
  }));

  const shineAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{rotateZ: '0deg'}, {translateX: shineValue.value}],
    shadowColor: '#ffffff',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 1,
    shadowRadius: 3,
  }));

  const didAnimated = async () => {
    const token = await getData('token');
    if (token) {
      setIsLoggedIn(true);
      navigation.replace('HomeScreen');
    }
  };

  const animateElements = () => {
    titleValue.value = withDelay(500, withTiming(0));
    titleShadowValue.value = withDelay(400, withTiming(1));

    mentionValue.value = withDelay(1000, withTiming(0));
    mentionShadowValue.value = withDelay(900, withTiming(1));

    // todo - show button value if not auth
    buttonValue.value = withDelay(1500, withTiming(0));
    buttonShadowValue.value = withDelay(1400, withTiming(1));
    shineValue.value = withDelay(
      2000,
      withTiming(
        300,
        {
          duration: 1000,
          easing: Easing.ease,
        },
        () => runOnJS(didAnimated)(),
      ),
    );
  };

  useEffect(() => {
    (() => {
      animateElements();
    })();
  }, []);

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
          <Text>and</Text>
          <Text style="text-purple-300">emma</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
