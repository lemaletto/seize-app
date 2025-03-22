import React, {useEffect, useState} from 'react';
import {Pressable, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {Button, Icon, Loader, Skeleton, Text} from '../../../theme/components';
import {
  GetSoundtracksByOffsetQuery,
  GetSoundtracksByOffsetQueryVariables,
} from '@generated';
import {useLazyQuery} from '@apollo/client';
import {useSound} from '@context';
import {GET_SOUNDTRACKS_BY_OFFSET} from '../../soundtrack/queries';

type Props = {
  onOpenMusicDocument: () => void;
};

export const SoundtrackActionSheet = ({onOpenMusicDocument}: Props) => {
  const [getSoundtracks, {data, loading, fetchMore}] = useLazyQuery<
    GetSoundtracksByOffsetQuery,
    GetSoundtracksByOffsetQueryVariables
  >(GET_SOUNDTRACKS_BY_OFFSET, {
    fetchPolicy: 'cache-and-network',
  });

  const [loadingId, setLoadingId] = useState<string | null>(null);
  const {setSoundtrack, removeTrack} = useSound();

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

  const listen = async (url: string) => {
    if (loadingId === url) {
      await removeTrack();
      setLoadingId(null);
      return;
    }

    try {
      setLoadingId(url);
      await removeTrack();
      await new Promise(() => setTimeout(() => {}, 1000));
      setSoundtrack(url);
    } catch {
      setLoadingId(null);
    }
  };

  return (
    <View className="flex-1">
      <ScrollView>
        <View className="flex-1" style={{gap: 12}}>
          {!loading &&
            data?.getSoundtracksByOffset.map((soundtrack, index) => (
              <Pressable
                onPress={() => listen(soundtrack.url)}
                className="py-4 px-2 border-b rounded-xl border-white flex-row items-center justify-between"
                key={index}>
                <Text>{soundtrack.name}</Text>
                <View>
                  {loadingId === soundtrack.url ? (
                    <Loader />
                  ) : (
                    <Icon name="playOutline" size={15} />
                  )}
                </View>
              </Pressable>
            ))}
          {loading && <Skeleton />}
          {data?.getSoundtracksByOffset.length === 0 && (
            <View className="flex-1 items-center">
              <Text className="text-gray-500 text-[12px]">
                No soundtracks yet
              </Text>
            </View>
          )}
          {preventFetch && data?.getSoundtracksByOffset.length !== 0 ? (
            <View className="items-center">
              <Text className="text-gray-500 text-[12px]">
                No more soundtracks
              </Text>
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
