import React from 'react';
import {Skeleton} from '../../theme/components';
import Animated, {FadeOut} from 'react-native-reanimated';

type Props = {
  children: JSX.Element;
  loading: boolean;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
  style?: string;
};
const Fallback = ({loading, children, width, height, style}: Props) => {
  return loading ? (
    <Animated.View exiting={FadeOut}>
      <Skeleton style={style} width={width} height={height} />
    </Animated.View>
  ) : (
    <>{children}</>
  );
};

export default Fallback;
