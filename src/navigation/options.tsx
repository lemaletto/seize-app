import {StackHeaderProps} from '@react-navigation/stack';
import {Header, Option} from './Header';

type NavigationOption = Omit<Partial<StackHeaderProps>, 'options'> & {
  options?: Option;
};

const navigationOptions = ({options}: NavigationOption) => {
  return {
    header: ({navigation, route}: StackHeaderProps) => (
      <Header navigation={navigation} route={route} options={options} />
    ),
  };
};

const gestureDisabled = {
  gestureEnabled: false,
};

export {navigationOptions, gestureDisabled};
