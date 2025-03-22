import {Dimensions, useWindowDimensions} from 'react-native';
import {
  initialWindowMetrics,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {IS_IOS} from '../config/constants';

// This hook is used prevent doing const {height: screenHeight, width: screenWidth}
// in all components
export const useDimensions = () => {
  const {height: screenHeight, width: screenWidth} = useWindowDimensions();

  const {bottom} = useSafeAreaInsets();

  // Function to properly calculate Android screen height
  const getAndroidScreenHeight = () => {
    // On Android, screen height might not take into account the bottom navigation bar
    // resulting in a difference between screenHeight returns by useWindowDimensions and
    // real screenHeight

    // First get dimensions screens, based on device orientation
    let dimensionScreenHeight = 0;
    if (Dimensions.get('window').height === screenHeight) {
      // Portrait
      dimensionScreenHeight = Dimensions.get('screen').height;
    } else {
      // Landscape
      dimensionScreenHeight = Dimensions.get('screen').width;
    }

    let bottomNavigatorBarHeight = dimensionScreenHeight - screenHeight;
    const initialWindowMetricsBottom = initialWindowMetrics?.insets.bottom || 0;

    if (
      // If bottomNavigatorBarHeight is not equal to 0, it means screenHeight already handle
      // bottom navigation bar
      bottomNavigatorBarHeight === 0 &&
      // If bottom safe area insets is 0, but initialWindowMetrics bottom is not equal to 0
      // it means device has a bottom navigation bar and it is not handle by screenHeight from useWindowDimensions
      // We need to handle it manually here by removing, from screenHeight, the initialWindowMetrics bottom value
      bottom === 0 &&
      initialWindowMetricsBottom !== 0
    ) {
      return screenHeight - initialWindowMetricsBottom;
    }
    // No bottom navigation bar or already handle in screenHeight, return screenHeight from useWindowDimensions
    return screenHeight;
  };

  return {
    screenHeight: IS_IOS ? screenHeight : getAndroidScreenHeight(),
    screenWidth,
  };
};
