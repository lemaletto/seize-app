import React from 'react';
import {Path, Svg, SvgProps} from 'react-native-svg';

type Props = {
  color?: string;
  size?: number;
} & SvgProps;

const SVGComponent = ({size, color, ...props}: Props) => {
  return (
    <Svg width={size} height={size} fill={color} viewBox="0 0 16 16" {...props}>
      <Path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
    </Svg>
  );
};

export default SVGComponent;
