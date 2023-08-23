import React from 'react';
import {ScrollView, View} from 'react-native';
import {Layout, Text, StepTitle, SimpleCard} from '../../../theme/components';
import tw from 'twrnc';
import {COLORFUL_IMG} from '../../../theme/constant';
import {lyricsCategories} from '../../../mock/data';

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
};
const ChooseCategory = ({setCurrentStep}: Props) => {
  const nextStep = () => {
    // * check valid category
    // * by id or something like this
    setCurrentStep((prev) => prev + 1);
  };
  return (
    <Layout variant="secondary">
      <ScrollView style={tw`mt-10`}>
        <View style={tw`w-11/12 mx-auto mt-10`}>
          <StepTitle purpleText="mood" lightText="Find your"></StepTitle>
          <Text type="MontserratMedium" style="mt-3">
            1. Choose a Category
          </Text>
          <View style={tw`mt-5`}>
            {lyricsCategories.map((item, id) => (
              <SimpleCard
                key={id}
                onPress={() => nextStep()}
                image={{uri: COLORFUL_IMG, style: 'opacity-60'}}
                text={{style: 'text-center text-sm', content: item.name}}
                size="Small"
              ></SimpleCard>
            ))}
          </View>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default ChooseCategory;
