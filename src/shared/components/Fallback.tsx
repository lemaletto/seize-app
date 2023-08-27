import React from 'react';
import {Skeleton} from '../../theme/components';

type Props = {
  children: JSX.Element;
  loading: boolean;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
};
const Fallback = ({loading, children, width, height}: Props) => {
  return loading ? <Skeleton width={width} height={height} /> : <>{children}</>;
};

export default Fallback;
