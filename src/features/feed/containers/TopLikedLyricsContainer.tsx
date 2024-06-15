import React, {useEffect} from 'react';
import {GetTopLikedLyricsQuery} from '../../../generated';
import tw from 'twrnc';
import {View} from 'react-native';
import {Skeleton, Text} from '../../../theme/components';
import {GET_TOP_LIKED_LYRICS} from '../queries';
import {useLazyQuery} from '@apollo/client';
import {useToast} from '../../../context';
import {TopLikedLyrics} from '../components';

export const TopLikedLyricsContainer = () => {
  const {display} = useToast();
  const [getTopLikedLyrics, {data, loading}] =
    useLazyQuery<GetTopLikedLyricsQuery>(GET_TOP_LIKED_LYRICS, {
      fetchPolicy: 'no-cache',
    });

  useEffect(() => {
    (async () => {
      await fetchTopLikedLyrics();
    })();
  }, []);

  const fetchTopLikedLyrics = async () => {
    try {
      await getTopLikedLyrics();
    } catch (error) {
      display('error', 'An Error Occured...');
    }
  };

  const render = () => {
    if (loading) {
      return (
        <View style={tw`w-1/2 mx-auto`}>
          <Skeleton height={10} width="100%" />
        </View>
      );
    }

    const topLiked = data?.getTopLikedLyrics || null;

    if (!topLiked) {
      return (
        <Text type="AlexBrush" style="text-center">
          No one yet, be the one !
        </Text>
      );
    }
    return <TopLikedLyrics lyrics={topLiked.lyrics} user={topLiked.user} />;
  };
  return <View style={tw`h-22 items-center justify-center`}>{render()}</View>;
};
