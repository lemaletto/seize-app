import {View, ImageSourcePropType, TouchableOpacity, Image} from 'react-native';
import {Text} from './Text';
import LinearGradient from 'react-native-linear-gradient';
import {Button} from './Button';

enum CardSize {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Xl = 'xl',
  XXl = 'xxl',
}

type Props = {
  onPress?: () => void;
  image?: string;
  text: string;
  style?: string;
  size?: `${CardSize}`;
  type?: 'title' | 'body';
};
export const Card = ({
  onPress,
  image,
  text,
  style,
  size = 'md',
  type = 'title',
}: Props) => {
  const getCardSize = () => {
    switch (size) {
      case 'sm':
        return 32;
      case 'lg':
        return 64;
      case 'xl':
        return 100;
      case 'xxl':
        return 130;
      case 'md':
      default:
        return 44;
    }
  };

  const getFontByType = () => {
    switch (type) {
      case 'body':
        return 'Asar';
      case 'title':
      default:
        return 'semiBold';
    }
  };

  const getTextStyleByType = () => {
    switch (type) {
      case 'body':
        return 'text-[15px]';
      case 'title':
      default:
        return 'text-xl';
    }
  };

  const getImage = () => {
    if (image && JSON.stringify(image).match(/http/)) {
      return {uri: image};
    }
    return typeof image === 'string' ? image : '';
  };

  const content = () => (
    <View className="w-full h-full flex-row justify-center items-center rounded-lg overflow-hidden">
      <Image
        src={getImage() as any}
        resizeMode="cover"
        blurRadius={10}
        borderRadius={6}
        className="h-full w-full z-10 absolute left-0 top-0"
      />
      <Text
        className={`z-30 w-8/12 text-center absolute ${getTextStyleByType()}`}>
        {text}
      </Text>
    </View>
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`rounded-md h-[${getCardSize()}] w-full ${style || ''}`}>
      {content()}
    </TouchableOpacity>
  );
};
