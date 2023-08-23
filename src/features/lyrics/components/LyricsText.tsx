import React from 'react';
import {useMemo, useState} from 'react';
import {sampleLyrics} from '../../../mock/data';
import {View} from 'react-native';
import tw from 'twrnc';
import {Text} from '../../../theme/components';
import {Lyrics} from '../../../generated';

type Props = {
  lyrics: Lyrics;
  shrink?: boolean;
};
const LyricsText = ({lyrics, shrink = false}: Props) => {
  const THRESHOLD = useMemo(() => 3, []);
  const [expand, setExpand] = useState(shrink);

  const toggleExpand = () => {
    setExpand((prev) => !prev);
  };

  return (
    <View>
      {lyrics.text.map((item, id) => (
        <View key={id}>
          {shrink && expand ? (
            <>
              {id <= THRESHOLD ? (
                <View style={tw`mb-5`}>
                  <Text type="MontserratBold" style="text-xl">
                    {item.line}
                  </Text>
                </View>
              ) : (
                <>
                  {id === sampleLyrics.length - 1 && (
                    <Text
                      type="MontserratBold"
                      style="text-xl mb-5"
                      onPress={toggleExpand}
                    >
                      ...
                    </Text>
                  )}
                </>
              )}
            </>
          ) : (
            <View style={tw`mb-5`}>
              <Text type="MontserratBold" style="text-xl">
                {item.line}
              </Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

export default LyricsText;
