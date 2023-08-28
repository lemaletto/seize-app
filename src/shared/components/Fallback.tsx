import React from 'react';
import {Skeleton} from '../../theme/components';

type Props = {
  children: JSX.Element;
  loading: boolean;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
  style?: string;
};
const Fallback = ({loading, children, width, height, style}: Props) => {
  return loading ? (
    <Skeleton style={style} width={width} height={height} />
  ) : (
    <>{children}</>
  );
};

export default Fallback;
