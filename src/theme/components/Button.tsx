import {
  GestureResponderEvent,
  ButtonProps,
  TouchableOpacity,
} from 'react-native';
import {Text} from './Text';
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
  text?: string;
  variant?: `${ButtonVariant}`;
  onPress: (e?: GestureResponderEvent) => void;
  loading?: boolean;
  disabled?: boolean;
} & Omit<ButtonProps, 'title'> & {className?: string};

export const Button = ({
  variant = 'primary',
  text,
  onPress,
  loading,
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
