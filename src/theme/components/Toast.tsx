import React, {useEffect, useState} from 'react';
import Text from './Text';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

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

  const getBackgroundColorByType = () => {
    switch (type) {
      case 'info':
        return '#282774';
      case 'success':
        return '#00D2A0';
      case 'warning':
        return '#c83d3b';
      case 'error':
        return '#000000';
    }
  };
  const style = useAnimatedStyle(() => {
    return {
      top: withTiming(top.value, config),
    };
  });

  useEffect(() => {
    setMounted(true);
    setTimeout(() => {
      setMounted(false);
    }, 1500);
  }, []);

  useEffect(() => {
    if (mounted) {
      top.value = withTiming(topInset - 30);
    } else {
      top.value = withTiming(-INITIAL_TOP_VALUE);
    }
  }, [mounted]);

  return (
    <Animated.View
      style={[
        {
          backgroundColor: getBackgroundColorByType(),
          margin: 30,
          position: 'absolute',
          zIndex: 30,
          paddingVertical: 20,
          marginHorizontal: '10%',
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          width: '80%',
        },
        style,
      ]}>
      <Text style="text-white mb-1" type="semiBold">
        {title}
      </Text>
      {message && (
        <Text style="text-white text-center text-xs w-10/12">{message}</Text>
      )}
    </Animated.View>
  );
};

export default Toast;
