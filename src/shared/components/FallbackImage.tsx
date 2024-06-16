import {ImageProps, ImageSourcePropType} from 'react-native';
import React from 'react';
import {MotiImage} from 'moti';
import tw from 'twrnc';
import {Skeleton} from '../../theme/components';

type Props = {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  image?: string | any;
  style?: string;
  sideImage?: boolean;
  onError?: () => void;
  cache?: 'default' | 'reload' | 'force-cache' | 'only-if-cached';
  key?: string;
} & Omit<ImageProps, 'source' | 'style'>;
const FallbackImage = ({
  setLoading,
  loading,
  image,
  style,
  sideImage,
  cache,
  key,
  onError,
  ...props
}: Props) => {
  const getImage = (): ImageSourcePropType => {
    if (image && JSON.stringify(image).match('http|file')) {
      return {uri: image, cache};
    }
    return image || '';
  };

  return (
    <>
      <MotiImage
        {...props}
        key={key}
        onLoadStart={() => {
          setLoading(true);
        }}
        onLoadEnd={() => {
          setLoading(false);
        }}
        onError={onError}
        source={getImage()}
        resizeMode="cover"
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
          `${style ? style : ''}`,
        )}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          type: 'timing',
          duration: 200,
        }}
      />
      {loading && <Skeleton style={` ${style ? style : ''}`} />}
    </>
  );
};

export default FallbackImage;
