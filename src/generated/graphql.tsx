export type Maybe<T> = T;
export type InputMaybe<T> = T;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AddDraftInput = {
  createdAt: Scalars['String']['input'];
  picture: Scalars['String']['input'];
  soundtrack?: InputMaybe<Scalars['String']['input']>;
  text?: InputMaybe<Array<InputMaybe<TextInput>>>;
  title: Scalars['String']['input'];
};

export type ChangePasswordInput = {
  currentPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type Comment = {
  __typename?: 'Comment';
  comment: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  likes: Array<Maybe<Scalars['String']['output']>>;
  userId: Scalars['String']['output'];
};

export type CommentInput = {
  comment: Scalars['String']['input'];
  lyricsId: Scalars['String']['input'];
};

export type CreateLyricsInput = {
  hashtags: Array<InputMaybe<Scalars['String']['input']>>;
  picture: Scalars['String']['input'];
  soundtrack?: InputMaybe<Scalars['String']['input']>;
  soundtrackId?: InputMaybe<Scalars['String']['input']>;
  soundtrackName?: InputMaybe<Scalars['String']['input']>;
  text: Array<InputMaybe<TextInput>>;
  title: Scalars['String']['input'];
};

export type Draft = {
  __typename?: 'Draft';
  createdAt?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  picture?: Maybe<Scalars['String']['output']>;
  soundtrack?: Maybe<Scalars['String']['output']>;
  text: Array<Maybe<DraftText>>;
  title: Scalars['String']['output'];
};

export type DraftText = {
  __typename?: 'DraftText';
  index: Scalars['Int']['output'];
  line: Scalars['String']['output'];
};

export type GetCommentsByLyricsIdResponse = {
  __typename?: 'GetCommentsByLyricsIdResponse';
  artistName: Scalars['String']['output'];
  comment: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id?: Maybe<Scalars['String']['output']>;
  picture?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

export type GetFeedResponse = {
  __typename?: 'GetFeedResponse';
  lyrics: Lyrics;
  user?: Maybe<User>;
};

export type GetLyricsResponse = {
  __typename?: 'GetLyricsResponse';
  lyrics?: Maybe<Lyrics>;
  user?: Maybe<User>;
};

export type GetProfileByUserIdResponse = {
  __typename?: 'GetProfileByUserIdResponse';
  lyrics: Array<Maybe<Lyrics>>;
  user: User;
};

export type GetTopLikedLyricsResponse = {
  __typename?: 'GetTopLikedLyricsResponse';
  lyrics: Lyrics;
  user?: Maybe<User>;
};

export type Lyrics = {
  __typename?: 'Lyrics';
  categories: Array<Maybe<Scalars['String']['output']>>;
  comments: Array<Maybe<Comment>>;
  createdAt: Scalars['String']['output'];
  dislikes: Array<Maybe<Scalars['String']['output']>>;
  hashtags: Array<Maybe<Scalars['String']['output']>>;
  hidden: Scalars['Boolean']['output'];
  id?: Maybe<Scalars['String']['output']>;
  likes: Array<Maybe<Scalars['String']['output']>>;
  locale: Scalars['String']['output'];
  picture: Scalars['String']['output'];
  reportCount: Scalars['Int']['output'];
  restricted: Scalars['Boolean']['output'];
  score: Scalars['Int']['output'];
  shares: Array<Maybe<Scalars['String']['output']>>;
  soundtrackId?: Maybe<Scalars['String']['output']>;
  text: Array<Maybe<Text>>;
  title: Scalars['String']['output'];
  userId: Scalars['String']['output'];
  viewedCount: Scalars['Int']['output'];
};

export type Meaning = {
  __typename?: 'Meaning';
  accepted: Scalars['Boolean']['output'];
  description: Scalars['String']['output'];
  id?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

export type MeaningInput = {
  description: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  acceptMeaning: Lyrics;
  addComment?: Maybe<Lyrics>;
  addDraft?: Maybe<User>;
  addMeaning: Lyrics;
  addSoundtrack: Soundtrack;
  changePassword: Scalars['Boolean']['output'];
  createLyrics?: Maybe<Lyrics>;
  deleteDraft?: Maybe<User>;
  deleteLyrics: Scalars['String']['output'];
  deleteMeaning?: Maybe<Lyrics>;
  deleteUser?: Maybe<Scalars['Boolean']['output']>;
  dislike?: Maybe<Lyrics>;
  increaseViewCount?: Maybe<Lyrics>;
  like?: Maybe<Lyrics>;
  reportLyrics: Scalars['Boolean']['output'];
  resetPassword: Scalars['Boolean']['output'];
  signIn?: Maybe<SignInResult>;
  signUp?: Maybe<SignUpResult>;
  subscribe?: Maybe<User>;
  updateDraft?: Maybe<User>;
  updateUser?: Maybe<User>;
  void?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationAcceptMeaningArgs = {
  accepted: Scalars['Boolean']['input'];
  lineIndex?: InputMaybe<Scalars['Int']['input']>;
  lyricsId: Scalars['String']['input'];
};


export type MutationAddCommentArgs = {
  commentInput: CommentInput;
};


export type MutationAddDraftArgs = {
  lyrics: AddDraftInput;
};


export type MutationAddMeaningArgs = {
  description: Scalars['String']['input'];
  lineIndex: Scalars['Int']['input'];
  lyricsId: Scalars['String']['input'];
};


export type MutationAddSoundtrackArgs = {
  soundtrackInput?: InputMaybe<SoundtrackInput>;
};


export type MutationChangePasswordArgs = {
  changePasswordInput: ChangePasswordInput;
};


export type MutationCreateLyricsArgs = {
  lyrics?: InputMaybe<CreateLyricsInput>;
};


export type MutationDeleteDraftArgs = {
  draftId: Scalars['String']['input'];
};


export type MutationDeleteLyricsArgs = {
  lyricsId: Scalars['String']['input'];
};


export type MutationDeleteMeaningArgs = {
  lineIndex: Scalars['Int']['input'];
  lyricsId: Scalars['String']['input'];
};


export type MutationDislikeArgs = {
  lyricsId: Scalars['String']['input'];
};


export type MutationIncreaseViewCountArgs = {
  lyricsId: Scalars['String']['input'];
};


export type MutationLikeArgs = {
  lyricsId: Scalars['String']['input'];
};


export type MutationReportLyricsArgs = {
  lyricsId: Scalars['String']['input'];
};


export type MutationResetPasswordArgs = {
  userId: Scalars['String']['input'];
};


export type MutationSignInArgs = {
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationSignUpArgs = {
  signUpInput: SignUpInput;
};


export type MutationSubscribeArgs = {
  userId: Scalars['String']['input'];
};


export type MutationUpdateDraftArgs = {
  lyrics: UpdateDraftInput;
};


export type MutationUpdateUserArgs = {
  args?: InputMaybe<UpdateUserInput>;
};

export type Query = {
  __typename?: 'Query';
  anything?: Maybe<Scalars['Boolean']['output']>;
  getAllLyrics: Array<Maybe<Lyrics>>;
  getAllUsers: Array<Maybe<User>>;
  getCommentsByLyricsId: Array<Maybe<GetCommentsByLyricsIdResponse>>;
  getFeed: Array<Maybe<GetFeedResponse>>;
  getLikedLyricsByUserId: Array<Maybe<Lyrics>>;
  getLyrics: GetLyricsResponse;
  getMe: User;
  getProfileByUserId?: Maybe<GetProfileByUserIdResponse>;
  getRecommendedProfile: Array<Maybe<User>>;
  getSoundtrack?: Maybe<Soundtrack>;
  getSoundtracksByOffset: Array<Maybe<Soundtrack>>;
  getTopLikedLyrics?: Maybe<GetTopLikedLyricsResponse>;
  getUserById?: Maybe<User>;
  getVersionGuard?: Maybe<Scalars['Boolean']['output']>;
  search: SearchResult;
};


export type QueryGetCommentsByLyricsIdArgs = {
  limit: Scalars['Int']['input'];
  lyricsId: Scalars['String']['input'];
};


export type QueryGetFeedArgs = {
  offset: Scalars['Int']['input'];
};


export type QueryGetLikedLyricsByUserIdArgs = {
  userId: Scalars['String']['input'];
};


export type QueryGetLyricsArgs = {
  lyricsId: Scalars['String']['input'];
};


export type QueryGetProfileByUserIdArgs = {
  offset: Scalars['Int']['input'];
  userId: Scalars['String']['input'];
};


export type QueryGetRecommendedProfileArgs = {
  offset: Scalars['Int']['input'];
};


export type QueryGetSoundtrackArgs = {
  id: Scalars['String']['input'];
};


export type QueryGetSoundtracksByOffsetArgs = {
  offset: Scalars['Int']['input'];
};


export type QueryGetUserByIdArgs = {
  userId: Scalars['String']['input'];
};


export type QueryGetVersionGuardArgs = {
  version: Scalars['String']['input'];
};


export type QuerySearchArgs = {
  term: Scalars['String']['input'];
};

export type SearchLyricsResponse = {
  __typename?: 'SearchLyricsResponse';
  lyrics?: Maybe<Lyrics>;
  user?: Maybe<User>;
};

export type SearchResult = {
  __typename?: 'SearchResult';
  lyricsResult: Array<Maybe<SearchLyricsResponse>>;
  users: Array<Maybe<User>>;
};

export type SignInResult = {
  __typename?: 'SignInResult';
  token: Scalars['String']['output'];
};

export type SignUpInput = {
  artistName: Scalars['String']['input'];
  email: Scalars['String']['input'];
  locale?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  platform?: InputMaybe<Scalars['String']['input']>;
};

export type SignUpResult = {
  __typename?: 'SignUpResult';
  token: Scalars['String']['output'];
};

export type Soundtrack = {
  __typename?: 'Soundtrack';
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  url: Scalars['String']['output'];
  userId: Scalars['String']['output'];
};

export type SoundtrackInput = {
  name: Scalars['String']['input'];
  url: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type Text = {
  __typename?: 'Text';
  id?: Maybe<Scalars['String']['output']>;
  index: Scalars['Int']['output'];
  likeCount?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  line: Scalars['String']['output'];
  meaning?: Maybe<Meaning>;
};

export type TextInput = {
  index: Scalars['Int']['input'];
  line: Scalars['String']['input'];
};

export type UpdateDraftInput = {
  createdAt: Scalars['String']['input'];
  id: Scalars['String']['input'];
  picture?: InputMaybe<Scalars['String']['input']>;
  soundtrack?: InputMaybe<Scalars['String']['input']>;
  text?: InputMaybe<Array<InputMaybe<TextInput>>>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  artistName?: InputMaybe<Scalars['String']['input']>;
  bio?: InputMaybe<Scalars['String']['input']>;
  experience?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  instagram?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  picture?: InputMaybe<Scalars['String']['input']>;
  tiktok?: InputMaybe<Scalars['String']['input']>;
  twitter?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  artistName: Scalars['String']['output'];
  ban?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['String']['output'];
  drafts: Array<Maybe<Draft>>;
  email: Scalars['String']['output'];
  experience: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  followers: Array<Maybe<Scalars['String']['output']>>;
  followings: Array<Maybe<Scalars['String']['output']>>;
  hasNotificationsEnabled: Scalars['Boolean']['output'];
  id?: Maybe<Scalars['String']['output']>;
  instagram?: Maybe<Scalars['String']['output']>;
  interestedIn: Array<Maybe<Scalars['String']['output']>>;
  lastActivity?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  lastSignIn?: Maybe<Scalars['String']['output']>;
  locale: Scalars['String']['output'];
  location?: Maybe<Scalars['String']['output']>;
  mode?: Maybe<Scalars['String']['output']>;
  password: Scalars['String']['output'];
  picture?: Maybe<Scalars['String']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  points?: Maybe<Scalars['Int']['output']>;
  role: Scalars['String']['output'];
  searchHistory: Array<Maybe<Scalars['String']['output']>>;
  tiktok?: Maybe<Scalars['String']['output']>;
  twitter?: Maybe<Scalars['String']['output']>;
  viewCount: Scalars['Int']['output'];
};

export type GetFeedQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
}>;


export type GetFeedQuery = { __typename?: 'Query', getFeed: Array<{ __typename?: 'GetFeedResponse', lyrics: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }, user?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } }> };

export type GetRecommendedProfileQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
}>;


export type GetRecommendedProfileQuery = { __typename?: 'Query', getRecommendedProfile: Array<{ __typename?: 'User', id?: string, artistName: string, picture?: string, firstName?: string, lastName?: string }> };

export type GetTopLikedLyricsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTopLikedLyricsQuery = { __typename?: 'Query', getTopLikedLyrics?: { __typename?: 'GetTopLikedLyricsResponse', lyrics: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }, user?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } } };

export type LikeMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type LikeMutation = { __typename?: 'Mutation', like?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type DislikeMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type DislikeMutation = { __typename?: 'Mutation', dislike?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type IncreaseViewCountMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type IncreaseViewCountMutation = { __typename?: 'Mutation', increaseViewCount?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type CreateLyricsMutationVariables = Exact<{
  lyrics?: InputMaybe<CreateLyricsInput>;
}>;


export type CreateLyricsMutation = { __typename?: 'Mutation', createLyrics?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type DeleteLyricsMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type DeleteLyricsMutation = { __typename?: 'Mutation', deleteLyrics: string };

export type AddCommentMutationVariables = Exact<{
  commentInput: CommentInput;
}>;


export type AddCommentMutation = { __typename?: 'Mutation', addComment?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type AddMeaningMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
  lineIndex: Scalars['Int']['input'];
  description: Scalars['String']['input'];
}>;


export type AddMeaningMutation = { __typename?: 'Mutation', addMeaning: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type AcceptMeaningMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
  accepted: Scalars['Boolean']['input'];
  lineIndex?: InputMaybe<Scalars['Int']['input']>;
}>;


export type AcceptMeaningMutation = { __typename?: 'Mutation', acceptMeaning: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> } };

export type ReportLyricsMutationVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type ReportLyricsMutation = { __typename?: 'Mutation', reportLyrics: boolean };

export type GetLyricsQueryVariables = Exact<{
  lyricsId: Scalars['String']['input'];
}>;


export type GetLyricsQuery = { __typename?: 'Query', getLyrics: { __typename?: 'GetLyricsResponse', lyrics?: { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }, user?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } } };

export type GetLikedLyricsByUserIdQueryVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type GetLikedLyricsByUserIdQuery = { __typename?: 'Query', getLikedLyricsByUserId: Array<{ __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }> };

export type GetCommentsByLyricsIdQueryVariables = Exact<{
  lyricsId: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
}>;


export type GetCommentsByLyricsIdQuery = { __typename?: 'Query', getCommentsByLyricsId: Array<{ __typename?: 'GetCommentsByLyricsIdResponse', comment: string, createdAt: string, userId: string, picture?: string, artistName: string, id?: string }> };

export type SearchQueryVariables = Exact<{
  term: Scalars['String']['input'];
}>;


export type SearchQuery = { __typename?: 'Query', search: { __typename?: 'SearchResult', lyricsResult: Array<{ __typename?: 'SearchLyricsResponse', user?: { __typename?: 'User', artistName: string }, lyrics?: { __typename?: 'Lyrics', id?: string, title: string, picture: string, categories: Array<string>, text: Array<{ __typename?: 'Text', line: string, index: number }> } }>, users: Array<{ __typename?: 'User', id?: string, firstName?: string, lastName?: string, picture?: string, artistName: string, points?: number }> } };

export type AddSoundtrackMutationVariables = Exact<{ [key: string]: never; }>;


export type AddSoundtrackMutation = { __typename?: 'Mutation', addSoundtrack: { __typename?: 'Soundtrack', id: string, url: string, userId: string } };

export type GetSoundtrackQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetSoundtrackQuery = { __typename?: 'Query', getSoundtrack?: { __typename?: 'Soundtrack', userId: string, id: string, url: string, name?: string } };

export type GetSoundtracksByOffsetQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
}>;


export type GetSoundtracksByOffsetQuery = { __typename?: 'Query', getSoundtracksByOffset: Array<{ __typename?: 'Soundtrack', url: string, userId: string, id: string, name?: string }> };

export type MutationMutationVariables = Exact<{
  password: Scalars['String']['input'];
  name: Scalars['String']['input'];
}>;


export type MutationMutation = { __typename?: 'Mutation', signIn?: { __typename?: 'SignInResult', token: string } };

export type SignUpMutationVariables = Exact<{
  signUpInput: SignUpInput;
}>;


export type SignUpMutation = { __typename?: 'Mutation', signUp?: { __typename?: 'SignUpResult', token: string } };

export type UpdateUserMutationVariables = Exact<{
  args?: InputMaybe<UpdateUserInput>;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type DeleteUserMutationVariables = Exact<{ [key: string]: never; }>;


export type DeleteUserMutation = { __typename?: 'Mutation', deleteUser?: boolean };

export type ResetPasswordMutationVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type ResetPasswordMutation = { __typename?: 'Mutation', resetPassword: boolean };

export type ChangePasswordMutationVariables = Exact<{
  changePasswordInput: ChangePasswordInput;
}>;


export type ChangePasswordMutation = { __typename?: 'Mutation', changePassword: boolean };

export type SubscribeMutationVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type SubscribeMutation = { __typename?: 'Mutation', subscribe?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type AddDraftMutationVariables = Exact<{
  lyrics: AddDraftInput;
}>;


export type AddDraftMutation = { __typename?: 'Mutation', addDraft?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type UpdateDraftMutationVariables = Exact<{
  lyrics: UpdateDraftInput;
}>;


export type UpdateDraftMutation = { __typename?: 'Mutation', updateDraft?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type DeleteDraftMutationVariables = Exact<{
  draftId: Scalars['String']['input'];
}>;


export type DeleteDraftMutation = { __typename?: 'Mutation', deleteDraft?: { __typename?: 'User', drafts: Array<{ __typename?: 'Draft', id?: string, picture?: string, createdAt?: string, soundtrack?: string, title: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { __typename?: 'Query', getMe: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type GetUserByIdQueryVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type GetUserByIdQuery = { __typename?: 'Query', getUserById?: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } };

export type GetVersionGuardQueryVariables = Exact<{
  version: Scalars['String']['input'];
}>;


export type GetVersionGuardQuery = { __typename?: 'Query', getVersionGuard?: boolean };

export type GetProfileByUserIdQueryVariables = Exact<{
  userId: Scalars['String']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetProfileByUserIdQuery = { __typename?: 'Query', getProfileByUserId?: { __typename?: 'GetProfileByUserIdResponse', lyrics: Array<{ __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }>, user: { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> } } };

export type GetMyProfileQueryVariables = Exact<{
  userId: Scalars['String']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetMyProfileQuery = { __typename?: 'Query', getProfileByUserId?: { __typename?: 'GetProfileByUserIdResponse', lyrics: Array<{ __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> }> } };

export type LyricsFragmentFragment = { __typename?: 'Lyrics', id?: string, userId: string, title: string, picture: string, likes: Array<string>, dislikes: Array<string>, shares: Array<string>, createdAt: string, categories: Array<string>, score: number, viewedCount: number, soundtrackId?: string, hashtags: Array<string>, locale: string, restricted: boolean, reportCount: number, hidden: boolean, text: Array<{ __typename?: 'Text', id?: string, index: number, line: string, likeCount?: Array<string>, meaning?: { __typename?: 'Meaning', id?: string, description: string, userId: string, accepted: boolean } }>, comments: Array<{ __typename?: 'Comment', id?: string, userId: string, comment: string, createdAt?: string, likes: Array<string> }> };

export type UserFragmentFragment = { __typename?: 'User', id?: string, firstName?: string, lastName?: string, email: string, password: string, role: string, picture?: string, artistName: string, followings: Array<string>, followers: Array<string>, platform?: string, location?: string, createdAt: string, bio?: string, interestedIn: Array<string>, points?: number, lastSignIn?: string, lastActivity?: string, searchHistory: Array<string>, hasNotificationsEnabled: boolean, locale: string, experience: string, ban?: string, viewCount: number, instagram?: string, twitter?: string, tiktok?: string, drafts: Array<{ __typename?: 'Draft', createdAt?: string, picture?: string, soundtrack?: string, title: string, id?: string, text: Array<{ __typename?: 'DraftText', index: number, line: string }> }> };
