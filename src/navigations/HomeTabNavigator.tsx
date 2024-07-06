import {View} from 'react-native';
import {
  BottomTabBarProps,
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {FeedScreen, WriteScreen, SearchScreen, UserScreen} from '../screens';
import {HomeIcons} from '../features/home/components';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';

const Tab = createBottomTabNavigator();

const TabBar = ({state, navigation}: BottomTabBarProps) => {
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: '2.5%',
        width: '95%',
        backgroundColor: '#00000077',
        marginHorizontal: 'auto',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 20,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 40,
          paddingVertical: 16,
        }}>
        {state.routes.map((route, index) => (
          <TouchableWithoutFeedback
            key={index}
            onPress={() => {
              navigation.navigate(route.name);
            }}>
            <HomeIcons
              focused={
                state.index != undefined
                  ? state.routeNames[state.index] === route.name
                  : undefined
              }
              route={route}
              key={index}
            />
          </TouchableWithoutFeedback>
        ))}
      </View>
    </View>
  );
};

const HomeTabNavigator = () => {
  const nestedScreenOptions: BottomTabNavigationOptions = {
    headerShown: false,
  };

  return (
    <Tab.Navigator
      screenOptions={{tabBarHideOnKeyboard: true}}
      tabBar={props => <TabBar {...props} />}>
      <Tab.Screen name="FeedScreen" component={FeedScreen} />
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
