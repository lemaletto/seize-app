import {Icon, IconVariant} from '../../../theme/components';
import {ParamListBase, RouteProp} from '@react-navigation/native';

const HomeIcons = ({
  route,
  focused,
  color,
  size,
}: {
  route: RouteProp<ParamListBase>;
  focused?: boolean;
  color?: string;
  size?: number;
}) => {
  const iconOptionsMap = new Map<string, keyof typeof IconVariant>([
    ['FeedScreen', focused ? 'home' : 'homeOutline'],
    ['WriteScreen', focused ? 'pencil' : 'pencilOutline'],
    ['UserScreen', focused ? 'personSharp' : 'person'],
    ['SearchScreen', focused ? 'search' : 'searchOutline'],
  ]);
  const iconName = iconOptionsMap.get(route.name) as keyof typeof IconVariant;
  color = focused ? 'white' : '#b8b8b8';
  size = 22;

  return <Icon name={iconName} size={size} color={color} />;
};

export default HomeIcons;
