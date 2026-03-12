import React, {useEffect, useState} from 'react';
import {Pressable, View} from 'react-native';
import {Button, Icon, Loader, Skeleton, Text} from '@theme/components';
import {
  GetSoundtracksByOffsetQuery,
  GetSoundtracksByOffsetQueryVariables,
} from '@generated';
import {useLazyQuery} from '@apollo/client';
import {useSound} from '@context';
import {GET_SOUNDTRACKS_BY_OFFSET} from '@features/soundtrack/queries';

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
    <View className="flex-1 bg-white ">
      <Text>I am the modal content!</Text>
    </View>
  );
};
