import React from 'react';
import {Text, Layout, StepTitle} from '../../../theme/components';
import {ScrollView, View} from 'react-native';
import tw from 'twrnc';
import {DetailCard} from '../../../theme/components';

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
};

const ChooseLyrics = ({setCurrentStep}: Props) => {
  return (
    <Layout variant="secondary">
      <ScrollView style={tw`mt-10`}>
        <View style={tw`w-11/12 mx-auto mt-10`}>
          <StepTitle purpleText="inspiration" lightText="Find your" />
          <Text type="MontserratMedium" style="mt-3">
            2. Choose Lyrics
          </Text>
          <View style={tw`mt-5`}>
            <DetailCard
              onPress={() => {
                setCurrentStep((prev) => prev + 1);
              }}
              state="Lyrics"
            />
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default ChooseLyrics;
