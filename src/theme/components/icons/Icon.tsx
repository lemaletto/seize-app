import React from 'react';
import {svgs} from './svgs';

type Props = {
  name: keyof typeof svgs;
  className?: string;
  color?: string;
  size?: number;
};
export const Icon = ({name, className, size, color}: Props) => {
  const SvgIcon = svgs[name];

  return <SvgIcon size={size} className={className} color={color} />;
};
