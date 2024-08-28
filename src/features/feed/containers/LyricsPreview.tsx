import {memo, useCallback, useEffect, useRef, useState} from 'react';
import tw from 'twrnc';
import {View, ImageBackground} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import {trigger} from 'react-native-haptic-feedback';
import {Text, Card, Avatar, Button, Badge} from '../../../theme/components';
import {RootNavigationProp} from '../../../types';
import {
  DeleteLyricsMutation,
  DeleteLyricsMutationVariables,
  DislikeMutation,
  DislikeMutationVariables,
  LikeMutation,
  LikeMutationVariables,
  Lyrics,
  ReportLyricsMutation,
  ReportLyricsMutationVariables,
  User,
} from '../../../generated';
import {useMutation} from '@apollo/client';
import {DELETE_LYRICS, DISLIKE, LIKE, REPORT_LYRICS} from '../../lyrics';
import {useActionSheet, useToast} from '../../../context';
import {useMe} from '../../../hooks';
import {TediousSectionActionSheet} from '../components';
import {client, dayjs} from '../../../services';
import {CommentActionSheet} from '../components';
import {BottomSheetModal} from '@gorhom/bottom-sheet';

type Props = {
  lyrics: Lyrics;
  user?: User;
};
const LyricsPreview = memo(({lyrics, user}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();
  // optional
  const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: false,
  };

  const ctaActionSheet = useRef<BottomSheetModal>(null);
  const commentActionSheet = useRef<BottomSheetModal>(null);
  const [comments, setComments] = useState(lyrics.comments || []);
  const [likes, setLikes] = useState(lyrics.likes || []);
  const [dislikes, setDislikes] = useState(lyrics.dislikes || []);

  const {showActionSheet, hideActionSheet} = useActionSheet();

  const [hashtags, setHashtags] = useState<any[]>(lyrics.hashtags);

  const activeHashtagsTranformValue = useSharedValue(-10);
  const activeHashtagsOpacityValue = useSharedValue(0);

  const commentAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: activeHashtagsTranformValue.value}],
    opacity: activeHashtagsOpacityValue.value,
  }));

  const {me} = useMe();

  const [like] = useMutation<LikeMutation, LikeMutationVariables>(LIKE);

  const [dislike] = useMutation<DislikeMutation, DislikeMutationVariables>(
    DISLIKE,
  );

  const [deleteLyrics, {loading: deleteLyricsLoading}] = useMutation<
    DeleteLyricsMutation,
    DeleteLyricsMutationVariables
  >(DELETE_LYRICS);

  const [reportLyrics, {loading: reportLyricsLoader}] = useMutation<
    ReportLyricsMutation,
    ReportLyricsMutationVariables
  >(REPORT_LYRICS);

  const handleLike = useCallback(async () => {
    try {
      trigger('impactLight', options);
      setLikes(prev => {
        if (prev.includes(me.id || '')) {
          return prev.filter(p => p !== me.id);
        }
        return [...prev, me.id || ''];
      });
      setDislikes(prev => {
        if (prev.includes(me.id || '')) {
          return prev.filter(p => p !== me.id);
        }
        return prev;
      });
      await like({
        variables: {
          lyricsId: lyrics.id || '',
        },
      });

      // todo - check lyrics likes dislikes when handling from feed to profile vice versa
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, [likes, dislikes]);

  const handleDislike = useCallback(async () => {
    trigger('impactLight', options);
    try {
      await dislike({
        variables: {
          lyricsId: lyrics.id || '',
        },
      });
      setDislikes(prev => {
        if (prev.includes(me.id || '')) {
          return prev.filter(p => p !== me.id);
        }
        return [...prev, me.id || ''];
      });
      setLikes(prev => {
        if (prev.includes(me.id || '')) {
          return prev.filter(p => p !== me.id);
        }
        return prev;
      });
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, [dislikes]);

  const handleDeleteLyrics = useCallback(async () => {
    trigger('impactLight', options);
    try {
      await deleteLyrics({
        variables: {
          lyricsId: lyrics.id || '',
        },
      });

      hideActionSheet();
      await new Promise(res => setTimeout(res, 750));
      await client.refetchQueries({include: 'active'});
      display('success', 'You deleted this lyrics');
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, []);

  const handleReportLyrics = useCallback(async () => {
    try {
      if (!lyrics.id) return;
      await reportLyrics({variables: {lyricsId: lyrics.id}});
      display('success', 'This lyrics has been reported');
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, []);

  const openThreeDotMenu = useCallback(() => {
    showActionSheet(
      ctaActionSheet.current,
      <TediousSectionActionSheet
        loading={deleteLyricsLoading}
        lyricsUserId={lyrics.userId || ''}
        onDeleteLyrics={handleDeleteLyrics}
        onReportLyrics={handleReportLyrics}
      />,
      undefined,
      {height: ['40%']},
    );
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (hashtags.length > 1) {
      intervalId = setInterval(async () => {
        setHashtags(prev => {
          const hashtagsExceptFirst = prev.filter((_, index) => index !== 0);
          return [...hashtagsExceptFirst, prev[0]];
        });
        activeHashtagsTranformValue.value = withSequence(
          withTiming(0, {duration: 1500}),
          withTiming(-10, {duration: 1500}),
        );
        activeHashtagsOpacityValue.value = withSequence(
          withTiming(1, {duration: 1500}),
          withTiming(0, {duration: 1500}),
        );
      }, 3000);
    }
    return () => clearInterval(intervalId);
  }, []);

  const renderHashtags = () => {
    return (
      <Animated.View
        style={[commentAnimatedStyle, tw`flex-row items-center gap-2`]}>
        <Badge
          state="Active"
          text={
            hashtags[0].length < 30
              ? `#${hashtags[0]}`
              : `#${hashtags[0].substring(0, 15)}...`
          }
        />
      </Animated.View>
    );
  };

  const openCommentsActionSheet = useCallback(() => {
    if (lyrics.id) {
      showActionSheet(
        commentActionSheet.current,
        <CommentActionSheet
          closeActionSheet={hideActionSheet}
          navigation={navigation}
          setComments={setComments}
          lyricsId={lyrics.id}
        />,
        undefined,
        {height: ['70%']},
      );
    }
  }, [comments]);

  const navigateToProfile = () => {
    if (!user) return;
    const history: any[] = navigation.getState().history || [];
    if (
      history[history.length - 1] &&
      history[history.length - 1].key?.match(/UserScreen/)
    ) {
      return;
    }
    hideActionSheet();

    user.id === me.id
      ? navigation.navigate('UserScreen')
      : navigation.navigate('ProfileScreen', {
          data: {userId: user.id},
        });
  };

  const createdAt = dayjs(
    parseInt(lyrics.createdAt || Date.now().toString()),
  ).isBefore(dayjs().add(2, 'day'))
    ? dayjs(parseInt(lyrics.createdAt) || Date.now()).fromNow()
    : dayjs(parseInt(lyrics.createdAt) || Date.now().toString()).format(
        'DD MMMM YYYY',
      );

  return (
    <View>
      {/* HEADER */}
      <View className="flex-row items-center mb-2">
        <View className="flex-1 flex-row items-center">
          <TouchableOpacity
            onPress={navigateToProfile}
            activeOpacity={0.1}
            style={tw`mr-2`}>
            <Avatar
              picture={user?.picture}
              artistName={user?.artistName || ''}
            />
          </TouchableOpacity>
          <Text type="thin" onPress={navigateToProfile}>
            {!user
              ? 'User has been deleted'
              : user.artistName.length > 20
              ? `${user.artistName.substring(0, 20)}...`
              : user.artistName}
          </Text>
          <Text style="mx-2">•</Text>
          <Text>{createdAt}</Text>
        </View>
        <Button
          iconSize={10}
          icon="threeDots"
          variant="ghost"
          onPress={openThreeDotMenu}
        />
      </View>
      {/* BODY */}
      <Card
        onPress={() =>
          navigation.navigate('LyricsScreen', {
            data: {
              lyricsId: lyrics.id,
            },
          })
        }
        text={lyrics.title}
        image={lyrics.picture}
        style="mb-3"
        type="body"
        size="lg"
      />
      {/* FOOTER */}
      <View style={tw`flex-row items-center gap-3 mx-2`}>
        <View style={tw`flex-row items-center gap-3`}>
          <Button
            active={likes.includes(me.id || '')}
            variant="ghost"
            iconColor={likes.includes(me.id || '') ? '#6678fd' : '#fff'}
            onPress={handleLike}
            icon={likes.includes(me.id || '') ? 'heartFilled' : 'heartOutline'}
            text={`${likes.length}`}
          />
          <Button
            iconColor={dislikes.includes(me.id || '') ? '#ff2c5a' : '#fff'}
            active={dislikes.includes(me.id || '')}
            variant="ghost"
            onPress={handleDislike}
            icon="trash"
            iconSize={17}
            text={`${dislikes.length}`}
          />
          <Button
            variant="ghost"
            onPress={openCommentsActionSheet}
            icon="commentOutline"
            text={`${comments.length}`}
          />
          <View style={tw`flex-4`}>
            {hashtags.length > 1 && renderHashtags()}
          </View>
        </View>
      </View>
    </View>
  );
}, propsAreEqual);

function propsAreEqual(prevProps: Props, nextProps: Props) {
  return (
    prevProps.lyrics.createdAt === nextProps.lyrics.createdAt &&
    prevProps.user?.picture === nextProps.user?.picture &&
    prevProps.user?.id === nextProps.user?.id &&
    prevProps.user?.firstName === nextProps.user?.firstName &&
    prevProps.user?.lastName === nextProps.user?.lastName &&
    prevProps.lyrics?.id === nextProps.lyrics?.id &&
    prevProps.lyrics?.userId === nextProps.lyrics?.userId &&
    prevProps.lyrics?.comments[0]?.id === nextProps.lyrics?.comments[0]?.id &&
    prevProps.lyrics?.text[0]?.line === nextProps.lyrics?.text[0]?.line &&
    prevProps.lyrics?.picture === nextProps.lyrics?.picture &&
    prevProps.lyrics?.likes.length === nextProps.lyrics?.likes.length
  );
}

export default LyricsPreview;
