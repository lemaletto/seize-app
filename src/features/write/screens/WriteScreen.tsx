import {
  Image,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {RootNavigationProp} from '@navigation';
import {useNavigation} from '@react-navigation/native';

import {Gutter, Text} from '@theme/components';
import {images} from '@theme/images';

export const WriteScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  return (
    <SafeAreaView className="flex-1 bg-gray-200 ">
      <ScrollView>
        <Gutter className="flex-1">
          <View className="mb-5">
            <Text className="text-xl">Write a new masterpiece 🌟</Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('TypeWriter', {soundtrackId: ''});
            }}
            className="w-full h-32 flex-row justify-center items-center rounded-lg overflow-hidden">
            <Image
              source={images.dark_room}
              resizeMode="cover"
              blurRadius={10}
              borderRadius={6}
              className="absolute h-full w-full z-0 left-0 top-0"
            />
            <Text className="text-white">Head in the cloud...</Text>
          </TouchableOpacity>

          <View className="my-5">
            <Text className="text-xl">Your drafts 📓</Text>
          </View>

          <View style={{gap: 12}}>
            {Array.from({length: 5}).map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  navigation.navigate('TypeWriter', {soundtrackId: ''});
                }}
                className="w-full h-32 flex-row justify-center items-center rounded-lg overflow-hidden">
                <Image
                  source={images.nono}
                  resizeMode="cover"
                  blurRadius={10}
                  borderRadius={6}
                  className="absolute h-full w-full z-0 left-0 top-0"
                />
                <Text className="text-white">Go get yo thing</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Gutter>
      </ScrollView>
    </SafeAreaView>
  );
};
