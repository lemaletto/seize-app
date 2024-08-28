import React, {useEffect, useRef, useState} from 'react';
import {Image, ImageBackground, ImageSourcePropType, View} from 'react-native';
import Canvas from 'react-native-canvas';
import Text from './Text';
import tw from 'twrnc';
import LinearGradient from 'react-native-linear-gradient';
import {FallbackImage} from '../../shared/components';
import {Swipeable, TouchableOpacity} from 'react-native-gesture-handler';
import Button from './Button';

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
  bottomText?: string;
  swipeableCb?: () => void;
};
const Card = ({
  onPress,
  image,
  text,
  style,
  sideImage,
  bottomText,
  size = 'md',
  type = 'title',
  swipeableCb,
}: Props) => {
  const canvasRef = useRef<Canvas>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      // ctx.drawImage(
      //   image,
      //   0,
      //   0,
      //   canvasRef.current?.width,
      //   canvasRef.current?.height,
      // );
    }
  }, []);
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

  const renderRightButtons = () => {
    return (
      <Button
        icon="downloadOutline"
        variant="danger"
        style="w-full h-full"
        onPress={() => swipeableCb && swipeableCb()}
      />
    );
  };

  const content = () => (
    <View
      style={tw`w-full h-full flex-row justify-center items-center rounded-lg overflow-hidden`}>
      {image && (
        <View className="p-4 absolute left-0 top-0 z-20 w-full h-full">
          <FallbackImage
            sideImage={sideImage}
            image={image}
            resizeMode="cover"
            blurRadius={10}
            borderRadius={6}
            style="h-full w-full "
            loading={loading}
            setLoading={setLoading}
          />
        </View>
      )}

      {image && (
        // <Canvas
        //   ref={canvasRef}
        //   style={{
        //     borderRadius: '10',
        //     position: 'absolute',
        //     zIndex: 10,
        //     backgroundColor: 'red',
        //     top: 0,
        //     left: 0,
        //     width: '100%',
        //     height: '100%',
        //     opacity: 0.5,
        //   }}
        // />
        <ImageBackground
          source={getImage()}
          className="absolute z-10 bg-red-300 top-0 left-0 w-full h-full"
          style={{opacity: 0.2}}
          blurRadius={90}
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
      {bottomText && (
        <Text type="extraLight" style="absolute right-2 bottom-2 z-30">
          {bottomText}
        </Text>
      )}
    </View>
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      style={tw.style(`rounded-md h-[${getCardSize()}] w-full ${style || ''}`)}>
      {swipeableCb ? (
        <Swipeable cancelsTouchesInView renderRightActions={renderRightButtons}>
          {content()}
        </Swipeable>
      ) : (
        content()
      )}
    </TouchableOpacity>
  );
};

export default Card;
