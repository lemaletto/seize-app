import React from 'react';
import {Text, Layout, DetailCard, StepTitle} from '../../../theme/components';
import {ScrollView, View} from 'react-native';
import tw from 'twrnc';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
};

const ChooseIntrumental = ({setCurrentStep}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  return (
    <Layout variant="secondary">
      <ScrollView style={tw`mt-10`}>
        <View style={tw`w-11/12 mx-auto mt-10`}>
          <StepTitle purpleText="tempo" lightText="Find your"></StepTitle>
          <Text type="MontserratMedium" style="mt-3">
            2. Choose Instrumental
          </Text>
          <View style={tw`mt-5`}>
            <DetailCard
              onPress={() => {
                navigation.navigate('RecordScreen');
              }}
              state="Instrumental"
            />
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default ChooseIntrumental;
