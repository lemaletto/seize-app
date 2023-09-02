import React from 'react';
import {Dimensions, FlatList} from 'react-native';
import {View} from 'react-native';
import tw from 'twrnc';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
  Skeleton,
} from '../../../theme/components';
import {storeData} from '../../../services';
import {useActionSheet} from '../../../context';
import WriteMachineActions, {ActionSelectionType} from './WriteMachineActions';
import {useTypeWriter} from '../hooks';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useTypeWriterContext} from '../contexts';
import {MotiImage} from 'moti';
import {generateRandomImage} from '../utils';
import {launchImageLibrary} from 'react-native-image-picker';

const TypeWriter = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const {lyricsInput, setCurrentLyricsInput, nextStep} = useTypeWriterContext();

  const {showActionSheet, hideActionSheet} = useActionSheet();
  const {editLine, handleKeyPressed, nextLine, selectLine, textLines, refs} =
    useTypeWriter({lyricsInputText: lyricsInput.text});

  const complete = async (): Promise<void> => {
    try {
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      throw error;
    }
  };

  const saveDraft = async () => {
    try {
      const jsonText = JSON.stringify(lyricsInput);
      const randoUUID = Date.now();
      await storeData(`draft-${randoUUID}-v`, jsonText);
    } catch (error) {
      throw error;
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = async (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        console.log('draft');
        break;
      case 'image':
        const imageFromLib = await launchImageLibrary({
          mediaType: 'photo',
          selectionLimit: 1,
          includeBase64: false,
        });
        if (imageFromLib.assets && imageFromLib.assets[0].uri) {
          setCurrentLyricsInput('picture', imageFromLib.assets[0].uri);
        }
        break;
      case 'randomImage':
        const res = await generateRandomImage();
        setCurrentLyricsInput('picture', res?.links?.download || '');
        break;
      case 'music':
        console.log('music');
        break;
      default:
        return;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(
      <WriteMachineActions actions={handleActions} />,
      undefined,
      {height: 'xl'},
    );
  };

  const renderHeader = () => {
    return (
      <View style={tw`mt-[${topInset - 10}px] gap-3`}>
        <View style={tw`flex-row justify-end items-center`}>
          <Button
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={openCTA}
            icon="threeDots"
          />
        </View>

        <Text type="semiBold" style="text-2xl text-center">
          pop_smoke
        </Text>
        <View style={tw`mt-2 mb-10`}>
          <Input
            variant="tertiary"
            value={lyricsInput.title}
            onChangeText={changeTitle}
            key="line"
            placeholder="Votre titre..."
          />
        </View>
      </View>
    );
  };

  return (
    <>
      <View
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <MotiImage
        source={{uri: lyricsInput.picture}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute  h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          type: 'timing',
          duration: 350,
        }}
      />
      <Gutter>
        <HideKeyboard>
          <View style={tw`flex-1`}>
            <View style={tw`my-5 flex-1`}>
              <FlatList
                showsVerticalScrollIndicator={false}
                scrollEnabled
                ListHeaderComponent={renderHeader()}
                data={textLines}
                keyExtractor={lineItem =>
                  `${lineItem?.index || Math.floor(Math.random() * 1000)}`
                }
                renderItem={({item: lineItem}) => (
                  <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <Input
                      ref={refs[lineItem.index]}
                      variant="secondary"
                      onFocus={() => selectLine(lineItem.index)}
                      placeholder="enter line here"
                      onChangeText={line => editLine(line, lineItem.index)}
                      onSubmitEditing={nextLine}
                      blurOnSubmit={false}
                      value={lineItem.line}
                      placeholderTextColor="#a5b5bd"
                      onKeyPress={handleKeyPressed}
                      autoCorrect={false}
                    />
                  </Animated.View>
                )}
              />
            </View>
            <View
              style={tw`flex-row gap-3 items-center justify-center mt-10 mb-[${
                bottomInset + 70
              }]`}>
              <Button
                variant="quiet"
                onPress={saveDraft}
                text="Enregistrer"
                style="rounded-xl flex-1"
              />

              <Button
                variant="primary"
                onPress={complete}
                text="GO"
                style="rounded-xl flex-1"
              />
            </View>
          </View>
        </HideKeyboard>
      </Gutter>
    </>
  );
};

export default TypeWriter;
