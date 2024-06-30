import React, {useState} from 'react';
import {Text, Badge, Input} from '../../../theme/components';
import {
  View,
  NativeSyntheticEvent,
  TextInputSubmitEditingEventData,
} from 'react-native';
import tw from 'twrnc';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';

type Props = {
  onSelectHashTags: (moodName: string) => void;
  hashtags: string[];
};

const LyricsOptionsActionSheet = ({onSelectHashTags, hashtags}: Props) => {
  const [tags, setTags] = useState<string[]>([...hashtags]);
  const [currentTag, setCurrentTag] = useState<string>('');

  const addTags = (
    e: NativeSyntheticEvent<TextInputSubmitEditingEventData>,
  ) => {
    e.preventDefault();
    if (
      !currentTag ||
      currentTag.trim().length === 0 ||
      tags.includes(currentTag)
    ) {
      setCurrentTag('');
      return;
    }
    setTags(prev => [
      ...prev,
      currentTag[0] === '#'
        ? currentTag.substring(1, currentTag.length)
        : currentTag,
    ]);
    setCurrentTag('');
    onSelectHashTags(currentTag);
  };

  const removeTag = (tag: string) => {
    setTags(prev =>
      prev.filter(t => t.trim().toLowerCase() !== tag.trim().toLowerCase()),
    );
    onSelectHashTags(tag);
  };

  return (
    <View>
      <Text type="regular" style="text-xl mb-5 text-center">
        About your lyrics
      </Text>
      <View style={tw`gap-2 mb-5`}>
        <Text type="light" style="text-[17px]">
          Tags
        </Text>
        <View style={tw`flex-row items-center gap-1`}>
          <Text type="extraLight" style="text-[14px]">
            Ajouter des tags pour exprimer votre
          </Text>
          <Text type="extraLight" style="text-purple-400 text-[14px]">
            mood
          </Text>
        </View>
        <View style={tw`gap-3`}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={tw`flex-row gap-2`}>
            {tags.map((tag, id) => (
              <TouchableOpacity
                style={tw`mr-2`}
                key={id}
                onPress={() => removeTag(tag)}>
                <Badge
                  text={tag}
                  style="text-xl"
                  state="Active"
                  textStyle="text-sm"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View>
            <Input
              className={`bg-transparent border ${
                tags.length >= 4 ? 'border-gray-700' : 'border-white'
              }`}
              maxLength={20}
              value={currentTag}
              disabled={tags.length >= 4}
              onChangeText={t => tags.length < 4 && setCurrentTag(t)}
              onSubmitEditing={addTags}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default LyricsOptionsActionSheet;
