import React from 'react';
import {TouchableOpacity, Image, View} from 'react-native';
import Text from './Text';
import tw from 'twrnc';

enum CardSize {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
}

type Props = {
  onPress?: () => void;
  image?: string;
  text: string;
  style?: string;
  size?: `${CardSize}`;
  type?: 'title' | 'body';
};
const Card = ({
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
        return 'MontserratSemiBold';
    }
  };

  const getTextStyleByType = () => {
    switch (type) {
      case 'body':
        return 'text-sm';
      case 'title':
      default:
        return 'text-xl';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={tw.style(
        `bg-[#7D7AFF] rounded-md h-[${getCardSize()}] w-full ${style || ''}`
      )}
    >
      <View style={tw`w-full h-full flex-row justify-center items-center`}>
        {image ? (
          <Image
            source={{uri: image}}
            resizeMode="cover"
            blurRadius={10}
            borderRadius={6}
            style={tw`h-full w-full absolute left-0 top-0`}
          />
        ) : (
          <></>
        )}
        <Text
          type={getFontByType()}
          style={`text-center w-10/12 ${getTextStyleByType()}`}
        >
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
