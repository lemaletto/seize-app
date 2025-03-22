import {
  Image,
  View,
  ActivityIndicator,
  GestureResponderEvent,
  ButtonProps,
  TouchableOpacity,
} from 'react-native';
import Icon from './icons/Icon';
import Text from './Text';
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
} & Partial<ButtonProps> & {className?: string};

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
  return (
    <TouchableOpacity
      disabled={disabled}
      className={`${props.className} w-full py-4 items-center border border-gray-400 rounded-lg `}
      onPress={onPress}
      {...props}>
      <Text type="semiBold" className="text-2xl text-red-400">
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
