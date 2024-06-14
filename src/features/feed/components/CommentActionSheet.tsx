import React, {Dispatch, SetStateAction, useState} from 'react';
import {View} from 'react-native';
import tw from 'twrnc';
import {BottomSheetTextInput, BottomSheetView} from '@gorhom/bottom-sheet';
import {FlatList} from 'react-native-gesture-handler';
import {Text} from '../../../theme/components';
import {
  AddCommentMutation,
  AddCommentMutationVariables,
  Comment,
} from '../../../generated';
import {useMutation} from '@apollo/client';
import {ADD_COMMENT} from '../../lyrics';
import {useToast} from '../../../context';
import {dayjs} from '../../../lib';
import {useMe} from '../../../hooks';

type Props = {
  comments: Comment[];
  setComments: Dispatch<SetStateAction<Comment[]>>;
  lyricsId?: string;
};
const CommentActionSheet = ({comments, lyricsId, setComments}: Props) => {
  const {display} = useToast();
  const {me} = useMe();
  const [comment, setComment] = useState('');
  const [commentsData, setCommentsData] = useState(comments);
  const [addComment] = useMutation<
    AddCommentMutation,
    AddCommentMutationVariables
  >(ADD_COMMENT);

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
      setCommentsData(prev => [...prev, newComment]);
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

  return (
    <BottomSheetView style={tw`flex-1`}>
      {/* <View style={tw`flex-1 gap-3`}> */}
      <FlatList
        ListHeaderComponent={() => (
          <Text type="semiBold" style="text-[20px] mb-6">
            Commentaires
          </Text>
        )}
        ItemSeparatorComponent={() => <View style={tw`h-3`} />}
        showsVerticalScrollIndicator={false}
        data={commentsData}
        keyExtractor={({id}) => id || (Math.random() * 1000).toString()}
        renderItem={({item}) => (
          <View style={tw`justify-between gap-1`}>
            <Text style="">{item.comment}</Text>
            <Text type="extraLight" style="text-[13px]">
              {dayjs(item.createdAt || Date.now()).fromNow()}
            </Text>
          </View>
        )}
      />
      {/* </View> */}
      <BottomSheetTextInput
        style={tw.style(
          {fontFamily: 'Montserrat'},
          `text-white py-2 rounded-md text-white bg-[#2424249a] text-[16px] px-3`,
        )}
        onSubmitEditing={async e => {
          e.preventDefault();
          await saveComment();
        }}
        value={comment}
        onChangeText={t => setComment(t)}
        placeholder="Votre commentaire"
      />
    </BottomSheetView>
  );
};

export default CommentActionSheet;
