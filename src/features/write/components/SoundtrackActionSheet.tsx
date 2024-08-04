import React, {useEffect, useState} from 'react';
import {GestureResponderEvent, Pressable, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import tw from 'twrnc';
import {Button, Icon, Loader, Skeleton, Text} from '../../../theme/components';
import {
  CreateLyricsInput,
  GetSoundtracksByOffsetQuery,
  GetSoundtracksByOffsetQueryVariables,
} from '../../../generated';
import {useMe} from '../../../hooks';
import {useLazyQuery} from '@apollo/client';
import {useSound, useToast} from '../../../context';
import {GET_SOUNDTRACKS_BY_OFFSET} from '../../soundtrack/queries';

type Props = {
  onOpenMusicDocument: () => void;
  onSelectSoundtrack: (url: string) => void;
  lyricsInput: CreateLyricsInput;
};

export const SoundtrackActionSheet = ({
  onOpenMusicDocument,
  onSelectSoundtrack,
  lyricsInput,
}: Props) => {
  const {me} = useMe();
  const {display} = useToast();

  const [getSoundtracks, {data, loading, fetchMore}] = useLazyQuery<
    GetSoundtracksByOffsetQuery,
    GetSoundtracksByOffsetQueryVariables
  >(GET_SOUNDTRACKS_BY_OFFSET, {
    fetchPolicy: 'cache-and-network',
  });

  const [loadingId, setLoadingId] = useState<string | null>(null);
  const {initializeSound, removeTrack, isPlaying} = useSound();

  const [preventFetch, setPreventFetch] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await getSoundtracks({
        variables: {
          offset: 0,
        },
      });

      if (
        res.data?.getSoundtracksByOffset &&
        res.data?.getSoundtracksByOffset.length <= 5
      ) {
        setPreventFetch(true);
      }
    })();

    return () => {
      removeTrack();
    };
  }, []);

  const more = () => {
    if (!data?.getSoundtracksByOffset || preventFetch) {
      return;
    }

    fetchMore<
      GetSoundtracksByOffsetQuery,
      GetSoundtracksByOffsetQueryVariables
    >({
      variables: {
        offset: data.getSoundtracksByOffset.length || 0,
      },
      updateQuery: (prev, {fetchMoreResult}) => {
        if (!fetchMoreResult) {
          setPreventFetch(true);
          return prev;
        }

        if (fetchMoreResult.getSoundtracksByOffset.length < 5) {
          setPreventFetch(true);
        }
        return Object.assign({}, prev, {
          getFeed: [
            ...prev.getSoundtracksByOffset,
            ...fetchMoreResult.getSoundtracksByOffset,
          ],
        });
      },
    });
  };

  const listen = async (e: GestureResponderEvent, url: string) => {
    if (loadingId === url) {
      await removeTrack();
      setLoadingId(null);
      return;
    }

    try {
      await removeTrack();
      e.persist();
      setLoadingId(url);
      await initializeSound(url, {
        artistName: me.artistName,
        picture: me.picture,
        title: lyricsInput.title,
      });
    } catch {
      setLoadingId(null);
    }
  };

  return (
    <View style={tw`flex-1`}>
      <ScrollView>
        <View className="flex-1" style={{gap: 12}}>
          {!loading &&
            data?.getSoundtracksByOffset.map((soundtrack, index) => (
              <Pressable
                onPress={() => {
                  removeTrack();
                  onSelectSoundtrack(soundtrack.url);
                }}
                className="py-4 px-2 border-b rounded-xl border-white flex-row items-center justify-between"
                key={index}>
                <Text>{soundtrack.name}</Text>
                <Pressable onPress={async e => await listen(e, soundtrack.url)}>
                  {loadingId === soundtrack.url ? (
                    <Loader />
                  ) : (
                    <Icon name="playOutline" size={15} />
                  )}
                </Pressable>
              </Pressable>
            ))}
          {loading && <Skeleton style="w-full h-12" />}
          {data?.getSoundtracksByOffset.length === 0 && (
            <View className="flex-1 items-center">
              <Text style="text-gray-500 text-[12px]">No soundtracks yet</Text>
            </View>
          )}
          {preventFetch && data?.getSoundtracksByOffset.length !== 0 ? (
            <View className="items-center">
              <Text style="text-gray-500 text-[12px]">No more soundtracks</Text>
            </View>
          ) : (
            <Button
              variant="ghost"
              text="Get more soundtracks"
              onPress={more}
            />
          )}
        </View>
      </ScrollView>
      <View className="">
        <Button text="Search in your phone" onPress={onOpenMusicDocument} />
      </View>
    </View>
  );
};
