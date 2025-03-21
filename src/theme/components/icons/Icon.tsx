import React from 'react';
import {IconVariant} from './iconDefinition';

type Props = {
  name: keyof typeof IconVariant;
  style?: string;
  size?: number;
  color?: string;
  type?: string;
};
const Icon = ({name = 'bell', style, size = 20, color = '#d1d1d1'}: Props) => {
  return <></>;
};

export default Icon;
