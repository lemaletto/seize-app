import React from 'react';
import {TouchableOpacity, View, ImageSourcePropType} from 'react-native';
import Text from './Text';
import tw from 'twrnc';
import LinearGradient from 'react-native-linear-gradient';
import {MotiImage} from 'moti';

enum CardSize {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Xl = 'xl',
  XXl = 'xxl',
}

type Props = {
  onPress?: () => void;
  image?: string | any;
  text: string;
  style?: string;
  size?: `${CardSize}`;
  type?: 'title' | 'body';
  sideImage?: boolean;
};
const Card = ({
  onPress,
  image,
  text,
  style,
  sideImage,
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

  const getImage = (): ImageSourcePropType => {
    if (image && JSON.stringify(image).match(/http/)) {
      return {uri: image};
    }
    return image || '';
  };

  getImage();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={tw.style(`rounded-md h-[${getCardSize()}] w-full ${style || ''}`)}>
      <View
        style={tw`w-full h-full flex-row justify-center items-center rounded-lg overflow-hidden`}>
        {image && (
          <MotiImage
            from={{opacity: 0}}
            animate={{opacity: 0.9}}
            transition={{
              type: 'timing',
              duration: 350,
            }}
            source={getImage()}
            resizeMode="cover"
            blurRadius={10}
            borderRadius={6}
            style={tw.style(
              sideImage
                ? {
                    transform: [
                      {translateX: 190},
                      {translateY: -30},
                      {rotate: '50deg'},
                    ],
                  }
                : {},
              `h-full w-full z-10 absolute left-0 top-0`,
            )}
          />
        )}
        <LinearGradient
          start={{x: 1, y: 0.1}}
          end={{x: 0.1, y: 0.9}}
          locations={[0.3, 0.9]}
          colors={['#000000', '#020105']}
          style={tw`w-full h-full absolute`}
        />
        <Text
          type={getFontByType()}
          style={`z-30 w-8/12 text-center absolute ${getTextStyleByType()}`}>
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
