import React, {Dispatch, SetStateAction, useEffect, useState} from 'react';
import {Pressable, View} from 'react-native';
import {
  BottomSheetTextInput,
  BottomSheetView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import {FlatList} from 'react-native-gesture-handler';
import {Avatar, Loader, Text} from '../../../theme/components';
import {
  AddCommentMutation,
  AddCommentMutationVariables,
  Comment,
  GetCommentsByLyricsIdQuery,
  GetCommentsByLyricsIdQueryVariables,
} from '../../../generated';
import {useLazyQuery, useMutation} from '@apollo/client';
import {ADD_COMMENT, GET_COMMENTS_BY_LYRICS_ID} from '../../lyrics';
import {useToast} from '../../../context';
import {dayjs} from '../../../lib';
import {useMe} from '../../../hooks';

type Props = {
  setComments: Dispatch<SetStateAction<Comment[]>>;
  lyricsId: string;
  onNavigateToProfile: () => void;
};
const CommentActionSheet = ({
  lyricsId,
  setComments,
  onNavigateToProfile,
}: Props) => {
  const {display} = useToast();
  const {me} = useMe();
  const [reachEndFetch, setIsEndFetch] = useState(false);
  const [comment, setComment] = useState('');
  const [commentsData, setCommentsData] = useState<
    GetCommentsByLyricsIdQuery['getCommentsByLyricsId']
  >([]);
  const [addComment] = useMutation<
    AddCommentMutation,
    AddCommentMutationVariables
  >(ADD_COMMENT);

  const [limit, setLimit] = useState(10);
  const [getCommentsByLyricsId, {data, error, loading}] = useLazyQuery<
    GetCommentsByLyricsIdQuery,
    GetCommentsByLyricsIdQueryVariables
  >(GET_COMMENTS_BY_LYRICS_ID, {fetchPolicy: 'no-cache'});

  const saveComment = async () => {
    try {
      if (!comment) {
        return;
      }
      if (!lyricsId) {
        throw new Error();
      }
      const newComment: Comment = {
        userId: me.id || '',
        comment,
        likes: [],
        createdAt: dayjs().format(),
      };

      setCommentsData(prev => [
        ...prev,
        {
          artistName: me.artistName,
          comment: comment,
          userId: me.id || '',
          id: Date.now().toString(),
          createdAt: dayjs().format(),
          picture: me.picture,
        },
      ]);

      setComment('');
      setComments(prev => [...prev, newComment]);
      await addComment({
        variables: {
          commentInput: {
            comment,
            lyricsId,
          },
        },
      });
    } catch (error) {
      display('error', 'AHHH');
    }
  };

  useEffect(() => {
    (async () => {
      getCommentsByLyricsId({variables: {limit, lyricsId}});
    })();
  }, [limit]);

  useEffect(() => {
    if (data?.getCommentsByLyricsId) {
      setCommentsData(data.getCommentsByLyricsId);
      const newComments = data.getCommentsByLyricsId || [];
      const newCommentsData = newComments.filter(
        (_, index) => index > commentsData.length - 1,
      );
      if (newCommentsData.length < 10) {
        setIsEndFetch(true);
      }
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      console.error('error getting comments', {error});
    }
  }, [error]);

  return (
    <BottomSheetView className="flex-1">
      <FlatList
        ListHeaderComponent={() => (
          <Text type="semiBold" style="text-[20px] mb-6">
            Commentaires
          </Text>
        )}
        ItemSeparatorComponent={() => <View className="h-3" />}
        showsVerticalScrollIndicator={false}
        data={commentsData}
        keyExtractor={({id}) => id || (Math.random() * 1000).toString()}
        ListFooterComponent={() =>
          loading ? (
            <></>
          ) : reachEndFetch ? (
            <View className="items-center h-10 justify-center mt-10">
              <Text>Reach end comment</Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => setLimit(prev => (prev += 10))}
              className="items-center h-10 justify-center mt-10">
              <Text>Load more</Text>
            </TouchableOpacity>
          )
        }
        renderItem={({item}) =>
          loading ? (
            <Loader />
          ) : (
            <Pressable className="gap-2" onPress={onNavigateToProfile}>
              <View className="flex-row items-center gap-2">
                <Avatar
                  artistName={item.artistName}
                  picture={item.picture}
                  size={10}
                />
                <View className="gap-1">
                  <View style={{gap: 4}} className="flex-row items-center">
                    <Text>{item.artistName}</Text>
                    <Text>•</Text>
                    <Text type="extraLight" style="text-[13px]">
                      {dayjs(item.createdAt || Date.now()).fromNow()}
                    </Text>
                  </View>

                  <Text type="light">{item.comment}</Text>
                </View>
              </View>
            </Pressable>
          )
        }
      />
      <BottomSheetTextInput
        className="text-white py-2 rounded-md bg-[#2424249a] text-[16px] px-3"
        style={{fontFamily: 'Montserrat'}}
        onSubmitEditing={async e => {
          e.preventDefault();
          await saveComment();
        }}
        value={comment}
        onChangeText={t => setComment(t)}
        placeholder="Votre commentaire"
        placeholderTextColor="#838383"
      />
    </BottomSheetView>
  );
};

export default CommentActionSheet;
