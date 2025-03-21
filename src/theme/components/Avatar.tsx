import {Image, View} from 'react-native';
import Text from './Text';
import {LinearGradient} from 'react-native-linear-gradient';

type Props = {
  picture?: string;
  artistName: string;
  size?: number;
  imageKey?: string;
};
const Avatar = ({picture, artistName, imageKey, size = 10}: Props) => {
  return (
    <View className={`w-${size} h-${size} overflow-hidden rounded-full`}>
      {picture ? (
        <Image
          key={imageKey}
          src={picture}
          className="h-full w-full"
          resizeMode="cover"
        />
      ) : (
        <View className="w-full h-full rounded-full bg-[#393939]">
          <LinearGradient
            start={{x: 1, y: 0.1}}
            end={{x: 0.1, y: 0.9}}
            locations={[0.3, 0.9]}
            colors={['#282774', '#1b1a4a']}
            className="w-full h-full rounded-lg flex-row items-center justify-center">
            <Text type="bold" style={`uppercase text-[${size}px]`}>
              {artistName[0]} {artistName[1]}
            </Text>
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

export default Avatar;
