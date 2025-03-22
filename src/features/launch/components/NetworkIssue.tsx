import React from 'react';
import {Gutter, Text} from '@theme/components';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';

const AnimatedGutter = Animated.createAnimatedComponent(Gutter);

export const NetworkIssue = () => {
  return (
    <AnimatedGutter
      entering={FadeIn}
      exiting={FadeOut}
      style={{gap: 12}}
      className="absolute bg-gray-200 w-full h-full items-center justify-center">
      <Text>Il semblerait que vous ne soyez plus connecté..</Text>
    </AnimatedGutter>
  );
};
