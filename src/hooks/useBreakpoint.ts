import {useDimensions} from './useDimensions';

const breakpoints = {
  sm: '0px',
  md: '360px',
  lg: '748px',
};

// Hook to retrieve breakpoint
const useBreakpoint = (): keyof typeof breakpoints => {
  const {screenWidth} = useDimensions();

  const extractPixelsValue = (value: string) =>
    Number(value.replace(/\D/g, ''));

  // >= to apply same rule as nativewind
  if (screenWidth >= extractPixelsValue(breakpoints.lg)) {
    return 'lg';
  } else if (screenWidth >= extractPixelsValue(breakpoints.md)) {
    return 'md';
  }
  return 'sm';
};

type Breakpoint = keyof typeof breakpoints;

export {useBreakpoint, type Breakpoint};
