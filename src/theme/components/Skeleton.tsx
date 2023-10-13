import {useEffect} from 'react';
import tw from 'twrnc';
import Animated, {
  withTiming,
  withRepeat,
  withSequence,
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

type Props = {
  width?: number | `${number}%`;
  height?: number | `${number}%`;
  style?: string;
};
const Skeleton = ({width = 200, height = 15, style}: Props) => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.3, {
          duration: 1000,
        }),
        withTiming(0.4, {
          duration: 1000,
        }),
      ),
      Infinity,
      true,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        {
          backgroundColor: '#6c6c6c',
          flex: 1,
          height,
          width,
          borderRadius: 5,
        },
        animatedStyle,
        tw`${style || ''}`,
      ]}
    />
  );
};

export default Skeleton;
