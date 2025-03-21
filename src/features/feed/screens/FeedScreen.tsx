import {useCallback, useEffect, useLayoutEffect, useState} from 'react';
import {
  View,
  ListRenderItemInfo,
  RefreshControl,
  Text as RNText,
} from 'react-native';
// todo - use FlashList instead
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {FeedHeader, LyricsPreview} from '../components';
import {Layout, Text, Card, Gutter, Loader} from '../../../theme/components';
import {RootNavigationProp} from '../../../navigation';
import {useLazyQuery} from '@apollo/client';
import {
  GetFeedQuery,
  GetFeedQueryVariables,
  GetFeedResponse,
} from '../../../generated';
import {GET_FEED} from '..';
import {TopLikedLyricsContainer, RecommendedProfileContainer} from '..';
import {images} from '../../../theme/images';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

export const FeedScreen = () => {
  return (
    <Layout variant="secondary" top={false}>
      <></>
    </Layout>
  );
};
