import {
  Image,
  View,
  ActivityIndicator,
  GestureResponderEvent,
  ButtonProps,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Icon from './icons/Icon';
import Text from './Text';
import tw from 'twrnc';
import {LinearGradient} from 'react-native-linear-gradient';
import {IconVariant} from './icons/iconDefinition';

enum ButtonVariant {
  primary = 'primary',
  secondary = 'secondary',
  danger = 'danger',
  info = 'info',
  quiet = 'quiet',
  ghost = 'ghost',
  gradientPrimary = 'gradientPrimary',
  gradientSecondary = 'gradientSecondary',
  outlined = 'outlined',
}

type Props = {
  variant?: `${ButtonVariant}`;
  icon?: keyof typeof IconVariant;
  onPress: (e?: GestureResponderEvent) => void;
  style?: string;
  image?: string;
  text?: string;
  loading?: boolean;
  active?: boolean;
  iconSize?: number;
  disabled?: boolean;
  iconColor?: string;
} & Partial<ButtonProps>;

const Button = ({
  variant = 'primary',
  icon,
  onPress,
  style,
  image,
  text,
  active,
  loading,
  iconSize,
  iconColor,
  disabled,
  ...props
}: Props) => {
  const getGradientColorByVariant = () => {
    switch (variant) {
      case 'quiet':
        return ['#f9f9f914', '#f9f9f914'];
      case 'gradientPrimary':
        return ['#060FE9', '#615eff'];
      case 'gradientSecondary':
        return ['#313131', '#0c0c0c'];
      case 'ghost':
        return ['transparent', 'transparent'];
      case 'secondary':
        return ['#c1bde8', '#c1bde8'];
      case 'danger':
        return ['#c32121', '#c32121'];
      case 'outlined':
        return ['transparent', 'transparent'];
      case 'info':
        return ['#3453af6e', '#b9c6fd88'];
      case 'primary':
      default:
        return ['#615eff2c', '#615eff71'];
    }
  };

  const getGradientStyleByVariant = () => {
    switch (variant) {
      case 'quiet':
        return 'border-gray-800';
      case 'gradientPrimary':
        return '';
      case 'gradientSecondary':
        return '';
      case 'secondary':
        return 'text-black';
      case 'outlined':
        return disabled ? 'border border-gray-400' : 'border border-white';
      case 'primary':
      default:
        return '';
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      style={tw` `}
      onPress={onPress}
      {...props}>
      <LinearGradient
        start={{x: 1, y: 0.1}}
        end={{x: 0.1, y: 0.9}}
        locations={[0.3, 0.9]}
        colors={
          !disabled ? getGradientColorByVariant() : ['#00000043', '#0000002a']
        }
        className={`rounded-full px-3 py-3 ${
          disabled ? 'bg-transparent' : ''
        } flex-row items-center justify-center ${getGradientStyleByVariant()} ${
          style || ''
        } `}>
        {loading && (
          <View style={tw`items-center justify-center`}>
            <ActivityIndicator color="white" />
          </View>
        )}
        {image && !loading && (
          <Image
            resizeMode="cover"
            style={tw`h-full w-full`}
            source={{uri: image}}
          />
        )}
        {!loading && (
          <View
            style={{gap: 8}}
            className="flex-row justify-center items-center">
            {icon && (
              <Icon
                name={icon}
                size={iconSize}
                color={
                  disabled
                    ? '#c2c2c2'
                    : iconColor
                    ? iconColor
                    : active
                    ? '#615eff'
                    : 'white'
                }
              />
            )}
            {text && (
              <View style={tw`items-center justify-center`}>
                <Text style={`${disabled ? 'text-gray-500' : ''}`}>{text}</Text>
              </View>
            )}
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default Button;
