import {View, ScrollView, TouchableWithoutFeedback, Image} from 'react-native';
import tw from 'twrnc';
import {COLORFUL_IMG} from '../../../theme/constant';
import {Text} from '../../../theme/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';

type Props = {
  recommended: {name: string; uri?: string; id?: string}[];
};
const Recommended = ({recommended}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const goToProfile = () => {
    navigation.navigate('ProfileScreen', {
      data: 'dada',
    });
  };
  return (
    <View>
      <Text type="MontserratSemiBold" style="text-[18px] w-11/12 mx-auto">
        Recommandé
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={tw`flex-row mt-4`}
      >
        {recommended.map((item, id) => (
          <TouchableWithoutFeedback
            style={tw`items-center mx-2`}
            key={id}
            onPress={goToProfile}
          >
            <View style={tw`flex-col items-center mx-1`}>
              <Image
                source={{uri: COLORFUL_IMG}}
                style={tw`rounded-full w-25 h-25`}
              />
              <Text type="MontserratLight" style="mt-2 text-[12px]">
                {item.name}
              </Text>
            </View>
          </TouchableWithoutFeedback>
        ))}
      </ScrollView>
    </View>
  );
};

export default Recommended;
