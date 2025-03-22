import {
  GestureResponderEvent,
  ButtonProps,
  TouchableOpacity,
} from 'react-native';
import {Text} from './Text';
import {IconVariant} from './icons';
import {twMerge} from 'tailwind-merge';
import cls from 'classnames';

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
  image?: string;
  text?: string;
  loading?: boolean;
  active?: boolean;
  iconSize?: number;
  disabled?: boolean;
  iconColor?: string;
} & Omit<ButtonProps, 'title'> & {className?: string};

export const Button = ({
  variant = 'primary',
  icon,
  onPress,
  image,
  text,
  active,
  loading,
  iconSize,
  iconColor,
  disabled,
  className,
  ...props
}: Props) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      className={twMerge(
        cls(
          'w-full py-3 items-center border-2 border-gray-800 rounded-lg',
          className,
        ),
      )}
      onPress={onPress}
      {...props}>
      <Text>{text}</Text>
    </TouchableOpacity>
  );
};
