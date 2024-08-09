import React, {useState} from 'react';
import {
  Easing,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

type Props = {
  onDidAnimated: () => Promise<void>;
};

const useSplashScreen = ({onDidAnimated}: Props) => {
  const [isEndAnimation, setIsEndAnimation] = useState(false);
  const titleShadowValue = useSharedValue(0);
  const buttonShadowValue = useSharedValue(0);
  const mentionShadowValue = useSharedValue(0);
  const logoOpacityValue = useSharedValue(0);

  const titleValue = useSharedValue(-10);
  const buttonValue = useSharedValue(-10);
  const mentionValue = useSharedValue(-10);
  const shineValue = useSharedValue(-100);
  const logoScaleValue = useSharedValue(1);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacityValue.value,
    transform: [{scale: logoScaleValue.value}],
  }));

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

  const didAnimate = async () => {
    await onDidAnimated();
    setIsEndAnimation(true);
  };

  const animateElements = () => {
    titleValue.value = withDelay(500, withTiming(0));
    titleShadowValue.value = withDelay(400, withTiming(1));

    logoOpacityValue.value = withDelay(500, withTiming(1));
    logoScaleValue.value = withDelay(
      900,
      withRepeat(
        withTiming(1.2, {duration: 1000}),
        -1,
        true,
        () => {},
        ReduceMotion.System,
      ),
    );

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
        () => runOnJS(didAnimate)(),
      ),
    );
  };

  return {
    isEndAnimation,
    titleAnimatedStyle,
    buttonAnimatedStyle,
    shineAnimatedStyle,
    mentionAnimatedStyle,
    logoAnimatedStyle,
    animateElements,
  };
};

export default useSplashScreen;
