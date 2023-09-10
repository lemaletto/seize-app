import {useEffect, useState} from 'react';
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
import {useToast, useActionSheet} from '../../../context';
import {useMe} from '../../../hooks';
import LyricsPreviewActionSheet from '../components/LyricsPreviewActionSheet';
import {client} from '../../../services';
import {CommentActionSheet} from '../components';

type Props = {
  lyrics: Lyrics;
  user: User;
};
const LyricsPreview = ({lyrics, user}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const {showActionSheet, hideActionSheet} = useActionSheet();
  const {display} = useToast();
  // optional
  const options = {
    enableVibrateFallback: true,
    ignoreAndroidSystemSettings: false,
  };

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

  const [like, {loading: likeLoading}] = useMutation<
    LikeMutation,
    LikeMutationVariables
  >(LIKE);

  const [dislike, {loading: dislikeLoading}] = useMutation<
    DislikeMutation,
    DislikeMutationVariables
  >(DISLIKE);

  const [deleteLyrics, {loading: deleteLyricsLoading}] = useMutation<
    DeleteLyricsMutation,
    DeleteLyricsMutationVariables
  >(DELETE_LYRICS);

  const handleLike = async () => {
    try {
      trigger('impactLight', options);
      await like({
        variables: {
          lyricsId: lyrics.id || '',
        },
      });

      display('success', 'You liked this lyrics');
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

      display('success', 'You disliked this lyrics');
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
      hideActionSheet();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const openThreeDotMenu = () => {
    showActionSheet(
      <LyricsPreviewActionSheet
        loading={deleteLyricsLoading}
        onDeleteLyrics={handleDeleteLyrics}
        onReportLyrics={() => alert('thanks for your feedback')}
        lyricsUserId={lyrics.userId}
      />,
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
      <CommentActionSheet lyricsId={lyrics.id} comments={lyrics.comments} />,
      undefined,
      {height: 'xl'},
    );
  };

  return (
    <View>
      {/* HEADER */}
      <View style={tw`flex-row items-center mb-2`}>
        <View style={tw`flex-1 flex-row items-center`}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ProfileScreen', {
                data: {
                  userId: user.id,
                },
              })
            }
            activeOpacity={0.1}
            style={tw`mr-2`}>
            <Avatar user={user} />
          </TouchableOpacity>
          <Text
            type="thin"
            onPress={() =>
              user.id === me.id
                ? navigation.navigate('UserScreen')
                : navigation.navigate('ProfileScreen', {
                    data: {userId: user.id},
                  })
            }>
            {user.artistName.length > 20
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
            active={lyrics.likes.includes(me.id || '')}
            style="flex-1"
            variant="ghost"
            onPress={handleLike}
            icon="chevronUp"
            loading={likeLoading || dislikeLoading}
            text={`${lyrics.likes.length}`}
          />
          <Button
            active={lyrics.dislikes.includes(me.id || '')}
            style="flex-1"
            variant="ghost"
            onPress={handleDislike}
            icon="chevronDown"
            loading={likeLoading || dislikeLoading}
            text={`${lyrics.dislikes.length}`}
          />
          <Button
            style="flex-1"
            variant="ghost"
            onPress={openCommentsActionSheet}
            icon="commentOutline"
            text={`${lyrics.comments.length}`}
          />
          <View style={tw`flex-4`}>
            {activeComments.length > 0 && renderComments()}
          </View>
        </View>
      </View>
    </View>
  );
};

export default LyricsPreview;
