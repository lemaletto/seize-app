import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {FeedScreen, WriteScreen, SearchScreen, UserScreen} from '../screens';
import {ParamListBase, RouteProp} from '@react-navigation/native';
import {HomeIcons} from '../features/home/components';
import {FeedHeader} from '../features/feed/components';

type ScreenOptionProps = {
  route: RouteProp<ParamListBase>;
};

const HomeTabNavigator = () => {
  const Tab = createBottomTabNavigator();

  const screenOptions: (
    props: ScreenOptionProps,
  ) => BottomTabNavigationOptions = ({route}) => ({
    tabBarIcon: props => <HomeIcons {...props} route={route} />,
    tabBarStyle: {
      position: 'absolute',
      bottom: 0,
      backgroundColor: '#040509',
      borderTopColor: 'transparent',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      marginHorizontal: '2%',
      shadowColor: '#0c0c29',
      shadowOpacity: 0.6,
      shadowRadius: 10,
    },
    tabBarShowLabel: false,
    tabBarHideOnKeyboard: true,
  });

  const nestedScreenOptions: BottomTabNavigationOptions = {
    headerShown: false,
  };

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen
        listeners={{
          tabPress: e => {
            // console.log(e);
          },
        }}
        name="FeedScreen"
        component={FeedScreen}
        options={{
          title: '',
          headerStyle: {
            backgroundColor: '#0F1112',
          },
          header: () => {
            return <FeedHeader />;
          },
          headerShadowVisible: false,
        }}
      />
      <Tab.Screen
        name="WriteScreen"
        options={nestedScreenOptions}
        component={WriteScreen}
      />
      <Tab.Screen
        name="SearchScreen"
        options={nestedScreenOptions}
        component={SearchScreen}
      />
      <Tab.Screen
        options={nestedScreenOptions}
        name="UserScreen"
        component={UserScreen}
      />
    </Tab.Navigator>
  );
};

export default HomeTabNavigator;
