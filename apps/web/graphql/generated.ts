import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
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
  DateTime: { input: any; output: any; }
};

export type AddToQueueInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
};

export type ChatMessage = {
  __typename?: 'ChatMessage';
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  guestId: Scalars['String']['output'];
  id: Scalars['String']['output'];
  text: Scalars['String']['output'];
};

export type ChatMessagesInput = {
  before?: InputMaybe<Scalars['String']['input']>;
  code: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type CreateRoomInput = {
  avatar: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  nickname: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type JoinRoomInput = {
  avatar: Scalars['String']['input'];
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  nickname: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  addToQueue: Room;
  createRoom: Room;
  joinRoom: Room;
  leavePresence?: Maybe<PresenceState>;
  nextAndSetTrack: NextAndSetTrackResult;
  pause?: Maybe<PlaybackState>;
  pickNextTrack: NextTrack;
  play?: Maybe<PlaybackState>;
  playbackHeartbeat?: Maybe<PlaybackState>;
  presenceHeartbeat?: Maybe<PresenceState>;
  removeFromQueue: Room;
  reportTrackEnded: NextAndSetTrackResult;
  seek?: Maybe<PlaybackState>;
  sendMessage: ChatMessage;
  setCurrentTrack?: Maybe<PlaybackState>;
  updateMemberProfile: Room;
};


export type MutationAddToQueueArgs = {
  input: AddToQueueInput;
};


export type MutationCreateRoomArgs = {
  input: CreateRoomInput;
};


export type MutationJoinRoomArgs = {
  input: JoinRoomInput;
};


export type MutationLeavePresenceArgs = {
  input: PresenceHeartbeatInput;
};


export type MutationNextAndSetTrackArgs = {
  input: NextAndSetTrackInput;
};


export type MutationPauseArgs = {
  input: PlaybackCommandInput;
};


export type MutationPickNextTrackArgs = {
  input: NextTrackInput;
};


export type MutationPlayArgs = {
  input: PlaybackCommandInput;
};


export type MutationPlaybackHeartbeatArgs = {
  input: PlaybackHeartbeatInput;
};


export type MutationPresenceHeartbeatArgs = {
  input: PresenceHeartbeatInput;
};


export type MutationRemoveFromQueueArgs = {
  input: RemoveFromQueueInput;
};


export type MutationReportTrackEndedArgs = {
  input: ReportTrackEndedInput;
};


export type MutationSeekArgs = {
  input: PlaybackCommandInput;
};


export type MutationSendMessageArgs = {
  input: SendMessageInput;
};


export type MutationSetCurrentTrackArgs = {
  input: PlaybackCommandInput;
};


export type MutationUpdateMemberProfileArgs = {
  input: UpdateMemberProfileInput;
};

export type NextAndSetTrackInput = {
  autoPlay?: Scalars['Boolean']['input'];
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
};

export type NextAndSetTrackResult = {
  __typename?: 'NextAndSetTrackResult';
  next: NextTrack;
  playback?: Maybe<PlaybackState>;
  room?: Maybe<Room>;
};

export type NextTrack = {
  __typename?: 'NextTrack';
  reason: Scalars['String']['output'];
  selectedByGuestId?: Maybe<Scalars['String']['output']>;
  trackId?: Maybe<Scalars['String']['output']>;
};

export type NextTrackInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
};

export type PlaybackCommandInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  positionMs?: InputMaybe<Scalars['Int']['input']>;
  trackId?: InputMaybe<Scalars['String']['input']>;
};

export type PlaybackHeartbeatInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  positionMs: Scalars['Int']['input'];
};

export type PlaybackState = {
  __typename?: 'PlaybackState';
  isPlaying: Scalars['Boolean']['output'];
  positionMs: Scalars['Int']['output'];
  serverTs: Scalars['Float']['output'];
  trackId?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type PresenceHeartbeatInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
};

export type PresenceState = {
  __typename?: 'PresenceState';
  code: Scalars['String']['output'];
  onlineGuestIds: Array<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  chatMessages: Array<ChatMessage>;
  getPlayback?: Maybe<PlaybackState>;
  room: Room;
  roomPresence: PresenceState;
  roomState: RoomState;
  youtubeSearch: YoutubeSearchPage;
  youtubeVideo?: Maybe<YoutubeVideo>;
};


export type QueryChatMessagesArgs = {
  input: ChatMessagesInput;
};


export type QueryGetPlaybackArgs = {
  code: Scalars['String']['input'];
};


export type QueryRoomArgs = {
  code: Scalars['String']['input'];
};


export type QueryRoomPresenceArgs = {
  code: Scalars['String']['input'];
};


export type QueryRoomStateArgs = {
  code: Scalars['String']['input'];
};


export type QueryYoutubeSearchArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  onlyMusic?: InputMaybe<Scalars['Boolean']['input']>;
  pageToken?: InputMaybe<Scalars['String']['input']>;
  term: Scalars['String']['input'];
};


export type QueryYoutubeVideoArgs = {
  id: Scalars['String']['input'];
};

export type QueueItem = {
  __typename?: 'QueueItem';
  addedByGuestId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  order: Scalars['Int']['output'];
  trackId: Scalars['String']['output'];
  youtubeVideo?: Maybe<YoutubeVideo>;
};

export type RemoveFromQueueInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  queueItemId: Scalars['String']['input'];
};

export type ReportTrackEndedInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
};

export type Room = {
  __typename?: 'Room';
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  maxMembers: Scalars['Float']['output'];
  members: Array<RoomMember>;
  playback?: Maybe<PlaybackState>;
  queue?: Maybe<Array<QueueItem>>;
  turnGuestId?: Maybe<Scalars['String']['output']>;
};

export type RoomDeletedEvent = {
  __typename?: 'RoomDeletedEvent';
  code: Scalars['String']['output'];
  reason: Scalars['String']['output'];
};

export type RoomMember = {
  __typename?: 'RoomMember';
  avatar: Scalars['String']['output'];
  guestId: Scalars['String']['output'];
  id: Scalars['String']['output'];
  joinedAt: Scalars['DateTime']['output'];
  nickname: Scalars['String']['output'];
  role: Scalars['String']['output'];
  title?: Maybe<Scalars['String']['output']>;
};

export type RoomState = {
  __typename?: 'RoomState';
  playback?: Maybe<PlaybackState>;
  presence: PresenceState;
  room?: Maybe<Room>;
};

export type SendMessageInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  text: Scalars['String']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  messageAdded: ChatMessage;
  playbackUpdated?: Maybe<PlaybackState>;
  presenceUpdated: PresenceState;
  queueUpdated: Room;
  roomDeleted: RoomDeletedEvent;
  roomUpdated: Room;
};


export type SubscriptionMessageAddedArgs = {
  code: Scalars['String']['input'];
};


export type SubscriptionPlaybackUpdatedArgs = {
  code: Scalars['String']['input'];
};


export type SubscriptionPresenceUpdatedArgs = {
  code: Scalars['String']['input'];
};


export type SubscriptionQueueUpdatedArgs = {
  code: Scalars['String']['input'];
};


export type SubscriptionRoomDeletedArgs = {
  code: Scalars['String']['input'];
};


export type SubscriptionRoomUpdatedArgs = {
  code: Scalars['String']['input'];
};

export type UpdateMemberProfileInput = {
  avatar: Scalars['String']['input'];
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  nickname: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type YoutubeSearchPage = {
  __typename?: 'YoutubeSearchPage';
  items: Array<YoutubeVideo>;
  nextPageToken?: Maybe<Scalars['String']['output']>;
};

export type YoutubeVideo = {
  __typename?: 'YoutubeVideo';
  channelTitle: Scalars['String']['output'];
  durationSec?: Maybe<Scalars['Int']['output']>;
  id: Scalars['String']['output'];
  thumbnailUrl?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

export type CreateRoomMutationVariables = Exact<{
  input: CreateRoomInput;
}>;


export type CreateRoomMutation = { __typename?: 'Mutation', createRoom: { __typename?: 'Room', code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } };

export type JoinRoomMutationVariables = Exact<{
  input: JoinRoomInput;
}>;


export type JoinRoomMutation = { __typename?: 'Mutation', joinRoom: { __typename?: 'Room', code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } };

export type RoomStateQueryVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type RoomStateQuery = { __typename?: 'Query', roomState: { __typename?: 'RoomState', room?: { __typename?: 'Room', code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } | null, playback?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null, presence: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } } };

export type RoomUpdatedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type RoomUpdatedSubscription = { __typename?: 'Subscription', roomUpdated: { __typename?: 'Room', id: string, code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } };

export type QueueUpdatedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type QueueUpdatedSubscription = { __typename?: 'Subscription', queueUpdated: { __typename?: 'Room', code: string, maxMembers: number, turnGuestId?: string | null, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null, members: Array<{ __typename?: 'RoomMember', guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }> } };

export type PlaybackUpdatedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type PlaybackUpdatedSubscription = { __typename?: 'Subscription', playbackUpdated?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type PresenceUpdatedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type PresenceUpdatedSubscription = { __typename?: 'Subscription', presenceUpdated: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } };

export type RoomDeletedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type RoomDeletedSubscription = { __typename?: 'Subscription', roomDeleted: { __typename?: 'RoomDeletedEvent', code: string, reason: string } };

export type ChatMessagesQueryVariables = Exact<{
  input: ChatMessagesInput;
}>;


export type ChatMessagesQuery = { __typename?: 'Query', chatMessages: Array<{ __typename?: 'ChatMessage', id: string, code: string, guestId: string, text: string, createdAt: any }> };

export type SendMessageMutationVariables = Exact<{
  input: SendMessageInput;
}>;


export type SendMessageMutation = { __typename?: 'Mutation', sendMessage: { __typename?: 'ChatMessage', id: string, code: string, guestId: string, text: string, createdAt: any } };

export type MessageAddedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type MessageAddedSubscription = { __typename?: 'Subscription', messageAdded: { __typename?: 'ChatMessage', id: string, code: string, guestId: string, text: string, createdAt: any } };

export type PresenceHeartbeatMutationVariables = Exact<{
  input: PresenceHeartbeatInput;
}>;


export type PresenceHeartbeatMutation = { __typename?: 'Mutation', presenceHeartbeat?: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } | null };

export type LeavePresenceMutationVariables = Exact<{
  input: PresenceHeartbeatInput;
}>;


export type LeavePresenceMutation = { __typename?: 'Mutation', leavePresence?: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } | null };

export type UpdateMemberProfileMutationVariables = Exact<{
  input: UpdateMemberProfileInput;
}>;


export type UpdateMemberProfileMutation = { __typename?: 'Mutation', updateMemberProfile: { __typename?: 'Room', code: string, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, avatar: string, title?: string | null, joinedAt: any }> } };

export type YoutubeSearchQueryVariables = Exact<{
  term: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  pageToken?: InputMaybe<Scalars['String']['input']>;
  onlyMusic?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type YoutubeSearchQuery = { __typename?: 'Query', youtubeSearch: { __typename?: 'YoutubeSearchPage', nextPageToken?: string | null, items: Array<{ __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null }> } };

export type YoutubeVideoQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type YoutubeVideoQuery = { __typename?: 'Query', youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null };

export type AddToQueueMutationVariables = Exact<{
  input: AddToQueueInput;
}>;


export type AddToQueueMutation = { __typename?: 'Mutation', addToQueue: { __typename?: 'Room', code: string, queue?: Array<{ __typename?: 'QueueItem', id: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } };

export type RemoveFromQueueMutationVariables = Exact<{
  input: RemoveFromQueueInput;
}>;


export type RemoveFromQueueMutation = { __typename?: 'Mutation', removeFromQueue: { __typename?: 'Room', code: string, queue?: Array<{ __typename?: 'QueueItem', id: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } };

export type NextAndSetTrackMutationVariables = Exact<{
  input: NextAndSetTrackInput;
}>;


export type NextAndSetTrackMutation = { __typename?: 'Mutation', nextAndSetTrack: { __typename?: 'NextAndSetTrackResult', next: { __typename?: 'NextTrack', reason: string, trackId?: string | null, selectedByGuestId?: string | null }, playback?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null, room?: { __typename?: 'Room', id: string, code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } | null } };

export type SetCurrentTrackMutationVariables = Exact<{
  input: PlaybackCommandInput;
}>;


export type SetCurrentTrackMutation = { __typename?: 'Mutation', setCurrentTrack?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type PlayMutationVariables = Exact<{
  input: PlaybackCommandInput;
}>;


export type PlayMutation = { __typename?: 'Mutation', play?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type PauseMutationVariables = Exact<{
  input: PlaybackCommandInput;
}>;


export type PauseMutation = { __typename?: 'Mutation', pause?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type SeekMutationVariables = Exact<{
  input: PlaybackCommandInput;
}>;


export type SeekMutation = { __typename?: 'Mutation', seek?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type PlaybackHeartbeatMutationVariables = Exact<{
  input: PlaybackHeartbeatInput;
}>;


export type PlaybackHeartbeatMutation = { __typename?: 'Mutation', playbackHeartbeat?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };

export type ReportTrackEndedMutationVariables = Exact<{
  input: ReportTrackEndedInput;
}>;


export type ReportTrackEndedMutation = { __typename?: 'Mutation', reportTrackEnded: { __typename?: 'NextAndSetTrackResult', next: { __typename?: 'NextTrack', reason: string, trackId?: string | null, selectedByGuestId?: string | null }, playback?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null, room?: { __typename?: 'Room', id: string, code: string, turnGuestId?: string | null, maxMembers: number, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } | null } };


export const CreateRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateRoomInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createRoom"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<CreateRoomMutation, CreateRoomMutationVariables>;
export const JoinRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"JoinRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JoinRoomInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"joinRoom"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<JoinRoomMutation, JoinRoomMutationVariables>;
export const RoomStateDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RoomState"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomState"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"room"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"playback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"presence"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]}}]} as unknown as DocumentNode<RoomStateQuery, RoomStateQueryVariables>;
export const RoomUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"RoomUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<RoomUpdatedSubscription, RoomUpdatedSubscriptionVariables>;
export const QueueUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"QueueUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"queueUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}}]}}]}}]} as unknown as DocumentNode<QueueUpdatedSubscription, QueueUpdatedSubscriptionVariables>;
export const PlaybackUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"PlaybackUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playbackUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PlaybackUpdatedSubscription, PlaybackUpdatedSubscriptionVariables>;
export const PresenceUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"PresenceUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"presenceUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<PresenceUpdatedSubscription, PresenceUpdatedSubscriptionVariables>;
export const RoomDeletedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"RoomDeleted"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomDeleted"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode<RoomDeletedSubscription, RoomDeletedSubscriptionVariables>;
export const ChatMessagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatMessages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessagesInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatMessages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<ChatMessagesQuery, ChatMessagesQueryVariables>;
export const SendMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SendMessageInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<SendMessageMutation, SendMessageMutationVariables>;
export const MessageAddedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"MessageAdded"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"messageAdded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<MessageAddedSubscription, MessageAddedSubscriptionVariables>;
export const PresenceHeartbeatDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PresenceHeartbeat"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PresenceHeartbeatInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"presenceHeartbeat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<PresenceHeartbeatMutation, PresenceHeartbeatMutationVariables>;
export const LeavePresenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LeavePresence"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PresenceHeartbeatInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"leavePresence"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<LeavePresenceMutation, LeavePresenceMutationVariables>;
export const UpdateMemberProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMemberProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateMemberProfileInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMemberProfile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateMemberProfileMutation, UpdateMemberProfileMutationVariables>;
export const YoutubeSearchDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"YoutubeSearch"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"term"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"pageToken"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"onlyMusic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"youtubeSearch"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"term"},"value":{"kind":"Variable","name":{"kind":"Name","value":"term"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"pageToken"},"value":{"kind":"Variable","name":{"kind":"Name","value":"pageToken"}}},{"kind":"Argument","name":{"kind":"Name","value":"onlyMusic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"onlyMusic"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}},{"kind":"Field","name":{"kind":"Name","value":"nextPageToken"}}]}}]}}]} as unknown as DocumentNode<YoutubeSearchQuery, YoutubeSearchQueryVariables>;
export const YoutubeVideoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"YoutubeVideo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]} as unknown as DocumentNode<YoutubeVideoQuery, YoutubeVideoQueryVariables>;
export const AddToQueueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddToQueue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AddToQueueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addToQueue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AddToQueueMutation, AddToQueueMutationVariables>;
export const RemoveFromQueueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveFromQueue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RemoveFromQueueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeFromQueue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<RemoveFromQueueMutation, RemoveFromQueueMutationVariables>;
export const NextAndSetTrackDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"NextAndSetTrack"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NextAndSetTrackInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nextAndSetTrack"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"next"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedByGuestId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"playback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"room"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<NextAndSetTrackMutation, NextAndSetTrackMutationVariables>;
export const SetCurrentTrackDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetCurrentTrack"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlaybackCommandInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setCurrentTrack"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<SetCurrentTrackMutation, SetCurrentTrackMutationVariables>;
export const PlayDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Play"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlaybackCommandInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"play"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PlayMutation, PlayMutationVariables>;
export const PauseDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Pause"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlaybackCommandInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pause"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PauseMutation, PauseMutationVariables>;
export const SeekDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Seek"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlaybackCommandInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seek"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<SeekMutation, SeekMutationVariables>;
export const PlaybackHeartbeatDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PlaybackHeartbeat"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlaybackHeartbeatInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playbackHeartbeat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PlaybackHeartbeatMutation, PlaybackHeartbeatMutationVariables>;
export const ReportTrackEndedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReportTrackEnded"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ReportTrackEndedInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reportTrackEnded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"next"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedByGuestId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"playback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"room"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<ReportTrackEndedMutation, ReportTrackEndedMutationVariables>;