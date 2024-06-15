import {useEffect} from 'react';
import {client} from '../../../services';
import {uploadImageFromURI, uploadMusicFromURI} from '../../../lib';
import {CreateLyrics} from '../contexts/TypeWriterContext';
import {removeTypename} from '../utils';
import {useMe} from '../../../hooks';
import {
  AddDraftMutation,
  AddDraftMutationVariables,
  TextInput as GQLTextInput,
  GetMeQuery,
  TextInput,
  UpdateDraftMutation,
  UpdateDraftMutationVariables,
} from '../../../generated';
import {useMutation} from '@apollo/client';
import {ADD_DRAFT, GET_ME, UPDATE_DRAFT} from '../../user';
import {useToast} from '../../../context';

type Props = {
  lyricsInput: CreateLyrics;
  setCurrentLyricsInput: (
    key: keyof CreateLyrics,
    value: string | number | GQLTextInput[] | string[],
  ) => void;

  textLines: TextInput[];
};

export const useDraft = ({
  lyricsInput,
  setCurrentLyricsInput,
  textLines,
}: Props) => {
  const {display} = useToast();
  const {me} = useMe();
  const [addDraft, {loading: addDraftLoading, error: addDraftError}] =
    useMutation<AddDraftMutation, AddDraftMutationVariables>(ADD_DRAFT);

  const [updateDraft, {loading: updateDraftLoading, error: updateDraftError}] =
    useMutation<UpdateDraftMutation, UpdateDraftMutationVariables>(
      UPDATE_DRAFT,
    );

  useEffect(() => {
    if (addDraftError) {
      display('error', 'Cannot add this draft', 'Please try later');
    }

    if (updateDraftError) {
      console.log({updateDraftError});
      display('error', 'Cannot update this draft', 'Please try later');
    }
  }, [addDraftError, updateDraftError]);

  const saveOrUpdateDraft = async (
    isUpdating: boolean = false,
  ): Promise<void> => {
    try {
      let picture: string | undefined = undefined;
      let music: string | undefined = undefined;

      // todo - check this this beurk
      // meaning it's a draft
      if (isUpdating) {
        const lyricsInputWithoutTypename = removeTypename(lyricsInput);
        const draftFound = me.drafts.find(
          d => d.id === lyricsInputWithoutTypename.id,
        );
        if (!draftFound) {
          setCurrentLyricsInput('id', '');
          return await saveOrUpdateDraft();
        }

        if (draftFound.picture != lyricsInputWithoutTypename.picture) {
          picture = await uploadImageFromURI(
            lyricsInputWithoutTypename.picture,
            me.id || '',
          );
        }

        if (
          lyricsInputWithoutTypename.soundtrack &&
          draftFound.soundtrack != lyricsInputWithoutTypename.soundtrack
        ) {
          music = await uploadMusicFromURI(
            lyricsInputWithoutTypename.soundtrack,
            me.id || '',
          );
        }

        const {data: updateDraftData} = await updateDraft({
          variables: {
            lyrics: {
              id: lyricsInputWithoutTypename.id,
              title: lyricsInputWithoutTypename.title,
              soundtrack: music,
              createdAt: new Date().toString(),
              text: textLines.map(tL => ({line: tL.line, index: tL.index})),
              picture,
            },
          },
        });

        const drafts = updateDraftData?.updateDraft?.drafts || [];

        display('success', 'Draft has been updated');

        return client.writeQuery<GetMeQuery>({
          query: GET_ME,
          data: {
            getMe: {
              ...me,
              drafts,
            },
          },
        });
      }

      picture = await uploadImageFromURI(lyricsInput.picture, me.id || '');

      if (lyricsInput.soundtrack) {
        music = await uploadMusicFromURI(lyricsInput.soundtrack, me.id || '');
      }

      const {data: addDraftData} = await addDraft({
        variables: {
          lyrics: {
            title: lyricsInput.title,
            soundtrack: music,
            createdAt: new Date().toString(),
            text: textLines.map(tL => ({line: tL.line, index: tL.index})),
            picture,
          },
        },
      });

      const drafts = addDraftData?.addDraft?.drafts || [];

      const draftId = drafts[drafts.length - 1].id;

      if (draftId) {
        setCurrentLyricsInput('id', draftId);
      }

      client.writeQuery<GetMeQuery>({
        query: GET_ME,
        data: {
          getMe: {
            ...me,
            drafts,
          },
        },
      });
      display(
        'success',
        'Draft has been saved',
        'You can select your drafts inside the menu on the top',
      );
    } catch (error) {
      console.error('lala', error);
      display('error', 'Error saving drafts', 'Please try later');
    }
  };

  return {addDraftLoading, saveOrUpdateDraft, updateDraftLoading};
};
