import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text} from './Text';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

const AnimatedView = Animated.createAnimatedComponent(View);

type Props = {
  type: `${ToastType}`;
  title: string;
  message?: string;
};

const INITIAL_TOP_VALUE = 150;

const Toast = ({type, title, message}: Props) => {
  const {top: topInset} = useSafeAreaInsets();
  const top = useSharedValue(-INITIAL_TOP_VALUE);
  const [mounted, setMounted] = useState(false);

  const config = {
    duration: 500,
    easing: Easing.ease,
  };

  const style = useAnimatedStyle(() => {
    return {
      top: top.value,
    };
  });

  useEffect(() => {
    setMounted(true);
    setTimeout(() => {
      setMounted(false);
    }, 1500);
  }, []);

  useEffect(() => {
    top.value = withTiming(
      mounted ? topInset - 80 : -INITIAL_TOP_VALUE,
      config,
    );
  }, [mounted]);

  return (
    <AnimatedView
      className="absolute rounded-b-lg items-center justify-center z-50 w-full bg-gray-800 pt-24 pb-4"
      style={style}>
      <Text className="text-gray-200 mb-1">{title}</Text>
      {message && (
        <Text className="text-gray-200 text-center text-xs w-10/12">
          {message}
        </Text>
      )}
    </AnimatedView>
  );
};

const styles = StyleSheet.create({
  blurView: {
    margin: 30,
    position: 'absolute',
    zIndex: 30,
    marginHorizontal: '10%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    width: '80%',
  },
  content: {
    paddingVertical: 20,
    width: '100%',
    height: '100%',
  },
});

export default Toast;
