import React from 'react';
import {Dimensions, FlatList} from 'react-native';
import {View} from 'react-native';
import tw from 'twrnc';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
} from '../../../theme/components';
import {storeData} from '../../../services';
import {useActionSheet, useToast} from '../../../context';
import WriteMachineActionSheet, {
  ActionSelectionType,
} from './WriteMachineActionSheet';
import DraftActionSheet from './DraftActionSheet';
import {useTypeWriter} from '../hooks';
import {useTypeWriterContext} from '../contexts';
import {MotiImage} from 'moti';
import {generateRandomImage, getImageFromGallery} from '../utils';
import {useMe} from '../../../hooks';
import {CreateLyricsInput} from '../../../generated';

const TypeWriter = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const {lyricsInput, setCurrentLyricsInput, nextStep, reset} =
    useTypeWriterContext();

  const {showActionSheet, hideActionSheet} = useActionSheet();
  const {editLine, handleKeyPressed, nextLine, selectLine, textLines, refs} =
    useTypeWriter({lyricsInputText: lyricsInput.text});
  const {display} = useToast();
  const {me} = useMe();

  const complete = async (): Promise<void> => {
    try {
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const saveDraft = async () => {
    try {
      const jsonText = JSON.stringify({...lyricsInput, text: textLines});
      const randomUUID = Date.now();
      await storeData(`draft-${randomUUID}-v`, jsonText);
      display(
        'success',
        'Draft has been saved',
        'You can select your drafts inside the menu on the top',
      );
    } catch (error) {
      display('error', 'Error saving drafts', 'Please try later');
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = async (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        hideActionSheet();
        await new Promise(res => setTimeout(res, 750));
        openDraftActionSheet();
        return;
      case 'image':
        const imageFromLib = await getImageFromGallery();
        if (imageFromLib) {
          setCurrentLyricsInput('picture', imageFromLib);
        }
        break;
      case 'randomImage':
        const imageGenerated = await generateRandomImage();
        setCurrentLyricsInput('picture', imageGenerated || '');
        break;
      case 'music':
        console.log('music');
        break;
      default:
        break;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(
      <WriteMachineActionSheet actions={handleActions} />,
      undefined,
      {height: 'xl'},
    );
  };

  const selectDraft = (draft: CreateLyricsInput) => {
    reset(draft);
    hideActionSheet();
  };

  const openDraftActionSheet = () => {
    showActionSheet(
      <DraftActionSheet onSelectDraft={selectDraft} />,
      undefined,
      {height: 'xl'},
    );
  };

  const getDisabledState = () => {
    return textLines.length <= 5 || lyricsInput.title.length === 0;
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
          {me.artistName}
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
          duration: 200,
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
                  `${
                    lineItem?.index !== undefined
                      ? lineItem?.index
                      : Math.floor(Math.random() * 1000)
                  }`
                }
                renderItem={({item: lineItem}) => (
                  <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <Input
                      ref={refs[lineItem.index]}
                      variant="secondary"
                      onFocus={() => selectLine(lineItem.index)}
                      placeholder="Enter your line bitch"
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
                disabled={getDisabledState()}
                variant="quiet"
                onPress={saveDraft}
                text="Enregistrer"
                style="rounded-xl flex-1"
              />

              <Button
                disabled={getDisabledState()}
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
