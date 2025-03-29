import React from 'react';
import {Path, Svg, SvgProps} from 'react-native-svg';

type Props = {
  color?: string;
  size?: number;
} & SvgProps;

const SVGComponent = ({size, color, ...props}: Props) => {
  return (
    <Svg width={size} height={size} fill={color} viewBox="0 0 16 16" {...props}>
      <Path
        fill-rule="evenodd"
        d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
      />
    </Svg>
  );
};

export default SVGComponent;
