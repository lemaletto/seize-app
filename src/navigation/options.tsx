import {BottomTabNavigationOptions} from '@react-navigation/bottom-tabs';
import {Header} from './Header';

const hiddenHeader: BottomTabNavigationOptions = {
  headerShown: false,
};

const header: BottomTabNavigationOptions = {
  header: ({navigation, route}) => (
    <Header navigation={navigation} route={route} />
  ),
};

const gestureDisabled = {
  gestureEnabled: false,
};

export {hiddenHeader, header, gestureDisabled};
