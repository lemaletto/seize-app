import {Gutter, Text} from '@theme/components';
import {SafeAreaView} from 'react-native';

export const FeedScreen = () => {
  return (
    <SafeAreaView className="bg-gray-200 flex-1">
      <Gutter>
        <Text className="text-3xl">Feed</Text>
      </Gutter>
    </SafeAreaView>
  );
};
