import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {VibrancyView} from '@react-native-community/blur';
import Text from './Text';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'twrnc';
import {TouchableOpacity} from 'react-native-gesture-handler';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

const AnimatedBlurView = Animated.createAnimatedComponent(VibrancyView);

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
    duration: 250,
    easing: Easing.ease,
  };

  const getBackgroundColorByType = () => {
    switch (type) {
      case 'info':
        return '#060611';
      case 'success':
        return '#282774';
      case 'warning':
        return '#c83d3b';
      case 'error':
        return '#ffffff';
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
    }, 2000);
  }, []);

  useEffect(() => {
    top.value = withTiming(mounted ? topInset - 30 : -INITIAL_TOP_VALUE);
  }, [mounted]);

  return (
    <AnimatedBlurView blurAmount={0} style={[styles.blurView, style]}>
      <LinearGradient
        start={{x: 1, y: 0.1}}
        end={{x: 0.1, y: 0.9}}
        locations={[0.3, 0.9]}
        style={styles.content}
        colors={['#060ee9', '#021195']}>
        <View style={styles.content}>
          <Text style="text-white mb-1 " type="semiBold">
            {title}
          </Text>
          {message && (
            <Text style="text-white text-center text-xs w-10/12">
              {message}
            </Text>
          )}
        </View>
      </LinearGradient>
    </AnimatedBlurView>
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
    alignItems: 'center',
    paddingVertical: 10,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
});

export default Toast;
