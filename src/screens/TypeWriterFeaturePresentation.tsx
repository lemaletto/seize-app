import {MotiImage} from 'moti';
import React from 'react';
import {Dimensions, SafeAreaView, View} from 'react-native';
import {imgs} from '../theme/image';
import tw from 'twrnc';

const TypeWriterFeaturePresentation = () => {
  return (
    <SafeAreaView>
      <MotiImage
        source={imgs.typewriter_feature_presentation}
        resizeMode="cover"
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          opacity: {
            type: 'timing',
            duration: 300,
          },
        }}
      />
      <View></View>
    </SafeAreaView>
  );
};

export default TypeWriterFeaturePresentation;
