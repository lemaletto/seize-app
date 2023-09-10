import React, {useEffect, useState} from 'react';
import {FlatList, View} from 'react-native';
import tw from 'twrnc';
import {useLazyQuery, useMutation} from '@apollo/client';
import {Avatar, Button, Input, Text} from '../../../theme/components';
import {
  AddCommentMutation,
  AddCommentMutationVariables,
  Comment,
  GetUserByIdQuery,
  GetUserByIdQueryVariables,
  User,
} from '../../../generated';
import {ADD_COMMENT} from '../../lyrics';
import {useToast} from '../../../context';
import {dayjs} from '../../../lib';
import {GET_USER_BY_ID} from '../../user';

type Props = {
  comments: Comment[];
  lyricsId?: string;
};
const CommentActionSheet = ({comments, lyricsId}: Props) => {
  const {display} = useToast();
  const [comment, setComment] = useState('');
  const [commentsData, setCommentsData] = useState(comments);
  const [pagination, setPagination] = useState(3);

  const [commentsWithUser, setCommentsWithUser] = useState<
    {user: User; comment: Comment}[]
  >([]);
  const [addComment] = useMutation<
    AddCommentMutation,
    AddCommentMutationVariables
  >(ADD_COMMENT);
  const [getUserById] = useLazyQuery<
    GetUserByIdQuery,
    GetUserByIdQueryVariables
  >(GET_USER_BY_ID);

  const saveComment = async () => {
    try {
      if (!lyricsId) {
        throw new Error();
      }
      const {data} = await addComment({
        variables: {
          commentInput: {
            comment,
            lyricsId,
          },
        },
      });
      const newComments = (data?.addComment?.comments as Comment[]) || [];
      setComment('');
      setCommentsData(newComments);
      display('success', 'Your comment has been added');
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  useEffect(() => {
    (async () => {
      for (let i = 0; i <= commentsData.length; i++) {
        if (i >= pagination) {
          return;
        }
        const comment = commentsData[i];
        const {data} = await getUserById({variables: {userId: comment.userId}});
        const user = data?.getUserById;
        if (user) {
          setCommentsWithUser(prev => [...prev, {comment, user}]);
        }
      }
    })();
  }, [commentsData, pagination]);

  return (
    <View style={tw`gap-3 flex-1`}>
      <View style={tw`flex-1 gap-3`}>
        <FlatList
          ListHeaderComponent={
            <Text type="semiBold" style="text-xl mb-6">
              Commentaires
            </Text>
          }
          ItemSeparatorComponent={() => <View style={tw`h-3`} />}
          showsVerticalScrollIndicator={false}
          scrollEnabled
          data={commentsWithUser}
          keyExtractor={() => (Math.random() * 1000).toString()}
          renderItem={({item, index}) =>
            index < pagination ? (
              <View style={tw`justify-between gap-1`}>
                <View style={tw`gap-1 flex-row items-center`}>
                  <Avatar size={8} user={item.user} />
                  <Text>{item.user.artistName}</Text>
                </View>
                <View style={tw`gap-2`}>
                  <Text style="">{item.comment.comment}</Text>
                  <Text type="extraLight" style="text-[13px]">
                    {dayjs(item.comment.createdAt || Date.now()).fromNow()}
                  </Text>
                </View>
              </View>
            ) : index === pagination ? (
              <Button
                text="Load more"
                onPress={() => setPagination(prev => (prev += 10))}
              />
            ) : (
              <></>
            )
          }
        />
      </View>
      <Input
        onSubmitEditing={async e => {
          e.preventDefault();
          await saveComment();
        }}
        value={comment}
        onChangeText={t => setComment(t)}
        placeholder="Votre commentaire"
      />
    </View>
  );
};

export default CommentActionSheet;
