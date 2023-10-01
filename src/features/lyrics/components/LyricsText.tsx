import React from 'react';
import {useMemo, useState} from 'react';
import tw from 'twrnc';
import {View} from 'react-native';
import {Text} from '../../../theme/components';
import {Lyrics} from '../../../generated';

type Props = {
  lyrics: Lyrics;
  shrink?: boolean;
  onSelectLine?: (index: number) => void;
};
const LyricsText = ({lyrics, shrink = false, onSelectLine}: Props) => {
  const THRESHOLD = useMemo<number>(() => 3, []);
  const [expand, setExpand] = useState<boolean>(shrink);

  const toggleExpand = () => {
    setExpand(prev => !prev);
  };

  return (
    <View>
      {lyrics.text.map((textItem, id) => (
        <View key={id}>
          {expand ? (
            <>
              {id <= THRESHOLD ? (
                <View style={tw`mb-5`}>
                  <Text
                    shadow={!!textItem.meaning?.accepted}
                    type="dark"
                    style="text-xl"
                    onPress={() =>
                      onSelectLine && onSelectLine(textItem.index)
                    }>
                    {textItem.line}
                  </Text>
                </View>
              ) : (
                <>
                  {id === lyrics.text.length - 1 && (
                    <Text
                      type="dark"
                      style="text-xl mb-5"
                      onPress={toggleExpand}>
                      ...
                    </Text>
                  )}
                </>
              )}
            </>
          ) : (
            <View style={tw`mb-5`}>
              <Text
                type="dark"
                shadow={!!textItem.meaning?.accepted}
                style="text-xl text-white"
                onPress={() => onSelectLine && onSelectLine(textItem.index)}>
                {textItem.line}
              </Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

export default LyricsText;
