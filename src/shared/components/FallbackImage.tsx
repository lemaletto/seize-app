import {ImageProps, ImageSourcePropType} from 'react-native';
import React from 'react';
import {MotiImage} from 'moti';
import {Skeleton} from '@theme/components';

// todo - delete this

type Props = {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  image?: string | any;
  style?: string;
  sideImage?: boolean;
  onError?: () => void;
  key?: string;
} & Omit<ImageProps, 'source' | 'style'>;
const FallbackImage = ({
  setLoading,
  loading,
  image,
  style,
  sideImage,
  key,
  onError,
  ...props
}: Props) => {
  const getImage = (): ImageSourcePropType => {
    if (image && JSON.stringify(image).match('http|file')) {
      return {uri: image};
    }
    return image || '';
  };

  return (
    <>
      <MotiImage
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
        className={`${style ? style : ''}`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        {...props}
      />
      {loading && <Skeleton style={` ${style ? style : ''}`} />}
    </>
  );
};

export default FallbackImage;
