import React, {useState} from 'react';
import {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {Dimensions, KeyboardAvoidingView, Platform, View} from 'react-native';
import {MotiView} from 'moti';
import tw from 'twrnc';
import {FallbackImage} from '../../../shared/components';
import {useToast} from '../../../context';

const WriteContainer = () => {
  const {currentStep, lyricsInput} = useTypeWriterContext();
  const [imageLoading, setImageLoading] = useState(false);
  const {display} = useToast();

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <TypeWriter />
          </MotiView>
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <LyricsInfos />
          </MotiView>
        );
      default:
        return <></>;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1, height: '100%'}}>
      <View
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <FallbackImage
        onError={() => {
          display(
            'error',
            'Impossible de récupérer cette image',
            'Veuillez en sélectionner une autre',
          );
        }}
        image={lyricsInput.picture}
        resizeMode="cover"
        blurRadius={20}
        style={`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        loading={imageLoading}
        setLoading={setImageLoading}
      />

      {renderWriteBySteps()}
    </KeyboardAvoidingView>
  );
};

export default WriteContainer;
