import {memo, useEffect, useRef, useState} from 'react';
import tw from 'twrnc';
import {View, TouchableOpacity} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import {trigger} from 'react-native-haptic-feedback';
import {Text, Card, Avatar, Button} from '../../../theme/components';
import {RootNavigationProp} from '../../../types';
import {
  Comment,
  DeleteLyricsMutation,
  DeleteLyricsMutationVariables,
  DislikeMutation,
  DislikeMutationVariables,
  GetAllLyricsByUserIdQuery,
  GetAllLyricsByUserIdQueryVariables,
  LikeMutation,
  LikeMutationVariables,
  Lyrics,
  User,
} from '../../../generated';
import {useMutation} from '@apollo/client';
import {
  DELETE_LYRICS,
  DISLIKE,
  GET_ALL_LYRICS_BY_USERID,
  LIKE,
} from '../../lyrics';
import {useActionSheet, useToast} from '../../../context';
import {useMe} from '../../../hooks';
import LyricsPreviewActionSheet from '../components/LyricsPreviewActionSheet';
import {client} from '../../../services';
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

  const {showActionSheet} = useActionSheet();

  const [activeComments, setActiveComments] = useState<Comment[]>(
    lyrics.comments,
  );

  const activeCommentTranformValue = useSharedValue(-10);
  const activeCommentOpacityValue = useSharedValue(0);

  const commentAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: activeCommentTranformValue.value}],
    opacity: activeCommentOpacityValue.value,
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

  const handleLike = async () => {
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
  };

  const handleDislike = async () => {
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
  };

  const handleDeleteLyrics = async () => {
    trigger('impactLight', options);
    try {
      const {data} = await deleteLyrics({
        variables: {
          lyricsId: lyrics.id || '',
        },
      });

      const deletedLyricsId = data?.deleteLyrics;

      if (deletedLyricsId) {
        const lyricsFromCache = client.readQuery<
          GetAllLyricsByUserIdQuery,
          GetAllLyricsByUserIdQueryVariables
        >({
          query: GET_ALL_LYRICS_BY_USERID,
          variables: {
            userId: me.id || '',
          },
        });
        const updatedLyrics =
          lyricsFromCache?.getAllLyricsByUserId.filter(
            lyricsItem => lyricsItem.id !== deletedLyricsId,
          ) || [];

        client.writeQuery<
          GetAllLyricsByUserIdQuery,
          GetAllLyricsByUserIdQueryVariables
        >({
          query: GET_ALL_LYRICS_BY_USERID,
          variables: {
            userId: me?.id || '',
          },
          data: {
            getAllLyricsByUserId: updatedLyrics,
          },
        });
      }

      display('success', 'You deleted this lyrics');
      // todo - hideActionSheet();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const openThreeDotMenu = () => {
    showActionSheet(
      ctaActionSheet.current,
      <LyricsPreviewActionSheet
        loading={deleteLyricsLoading}
        lyricsUserId={lyrics.id || ''}
        onDeleteLyrics={handleDeleteLyrics}
        onReportLyrics={() => {
          console.log('yes');
        }}
      />,
      undefined,
      {height: ['25%', '40%']},
    );
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (activeComments.length > 1) {
      intervalId = setInterval(async () => {
        setActiveComments(prev => {
          const commentsExceptFirst = prev.filter((_, index) => index !== 0);
          return [...commentsExceptFirst, prev[0]];
        });
        activeCommentTranformValue.value = withSequence(
          withTiming(0, {duration: 1500}),
          withTiming(-10, {duration: 1500}),
        );
        activeCommentOpacityValue.value = withSequence(
          withTiming(1, {duration: 1500}),
          withTiming(0, {duration: 1500}),
        );
      }, 3000);
    }
    return () => clearInterval(intervalId);
  }, []);

  const renderComments = () => {
    return (
      <Animated.View
        style={[commentAnimatedStyle, tw`flex-row items-center gap-2`]}>
        <Text numberOfLines={1}>
          {activeComments[0].comment.length < 30
            ? activeComments[0].comment
            : `${activeComments[0].comment.substring(0, 15)}...`}
        </Text>
      </Animated.View>
    );
  };

  const openCommentsActionSheet = () => {
    showActionSheet(
      ctaActionSheet.current,
      <CommentActionSheet
        comments={comments}
        setComments={setComments}
        lyricsId={lyrics.id}
      />,
    );
  };

  const navigateToProfile = () => {
    if (!user) return;
    const history: any[] = navigation.getState().history || [];
    if (
      history[history.length - 1] &&
      history[history.length - 1].key?.match(/UserScreen/)
    ) {
      return;
    }

    user.id === me.id
      ? navigation.navigate('UserScreen')
      : navigation.navigate('ProfileScreen', {
          data: {userId: user.id},
        });
  };

  return (
    <View>
      {/* HEADER */}
      <View style={tw`flex-row items-center mb-2`}>
        <View style={tw`flex-1 flex-row items-center`}>
          <TouchableOpacity
            onPress={navigateToProfile}
            activeOpacity={0.1}
            style={tw`mr-2`}>
            <Avatar user={user} />
          </TouchableOpacity>
          <Text type="thin" onPress={navigateToProfile}>
            {!user
              ? 'User has been deleted'
              : user.artistName.length > 20
              ? `${user.artistName.substring(0, 20)}...`
              : user.artistName}
          </Text>
          <Text style="mx-2">•</Text>
          <Text
            onPress={() =>
              navigation.navigate('LyricsScreen', {
                data: {
                  lyricsId: lyrics.id,
                },
              })
            }>
            {lyrics.title.length > 30
              ? `${lyrics.title.substring(0, 30)}...`
              : lyrics.title}
          </Text>
        </View>
        <Button
          iconSize={10}
          icon="threeDots"
          variant="ghost"
          style="w-8 h-8"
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
        text={lyrics.text[0].line}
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
            style="flex-1"
            variant="ghost"
            iconColor={likes.includes(me.id || '') ? '#f8fd66' : '#fff'}
            onPress={handleLike}
            icon="sun"
            text={`${likes.length}`}
          />
          <Button
            iconColor={dislikes.includes(me.id || '') ? '#ff2c5a' : '#fff'}
            active={dislikes.includes(me.id || '')}
            style="flex-1"
            variant="ghost"
            onPress={handleDislike}
            icon="cloudy"
            text={`${dislikes.length}`}
          />
          <Button
            style="flex-1"
            variant="ghost"
            onPress={openCommentsActionSheet}
            icon="commentOutline"
            text={`${comments.length}`}
          />
          <View style={tw`flex-4`}>
            {activeComments.length > 0 && renderComments()}
          </View>
        </View>
      </View>
    </View>
  );
}, propsAreEqual);

function propsAreEqual(prevProps: Props, nextProps: Props) {
  return (
    prevProps.user?.id === nextProps.user?.id &&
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
