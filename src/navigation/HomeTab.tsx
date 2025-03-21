import {View, Pressable} from 'react-native';
import {
  BottomTabBarProps,
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {HomeIcons} from '../features/home/components';
import {FeedScreen} from '@features/feed/screens';
import {WriteScreen} from '@features/write/screens';
import SearchScreen from '@features/search/screens/SearchScreen';
import {UserScreen} from '@features/user/screens';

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
          <Pressable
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
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export const HomeTab = () => {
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
