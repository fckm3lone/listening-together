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
  JSON: { input: any; output: any; }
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
  guestId?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  meta?: Maybe<Scalars['JSON']['output']>;
  text: Scalars['String']['output'];
  type: Scalars['String']['output'];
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

export type LeavePresenceInput = {
  avatar: Scalars['String']['input'];
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  nickname: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type MarkOfflineInput = {
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
};

export type Moment = {
  __typename?: 'Moment';
  bucketMs: Scalars['Int']['output'];
  topReactions: Array<MomentReaction>;
  total: Scalars['Int']['output'];
  trackId: Scalars['String']['output'];
};

export type MomentReaction = {
  __typename?: 'MomentReaction';
  count: Scalars['Int']['output'];
  emoji: Scalars['String']['output'];
  guestIds: Array<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  addToQueue: Room;
  createRoom: Room;
  joinRoom: Room;
  leavePresence?: Maybe<PresenceState>;
  markOffline?: Maybe<PresenceState>;
  nextAndSetTrack: NextAndSetTrackResult;
  pause?: Maybe<PlaybackState>;
  pickNextTrack: NextTrack;
  play?: Maybe<PlaybackState>;
  playQueueItem: PlayQueueItemResult;
  playTrackAt?: Maybe<PlaybackState>;
  playbackHeartbeat?: Maybe<PlaybackState>;
  presenceHeartbeat?: Maybe<PresenceState>;
  removeFromQueue: Room;
  reportTrackEnded: NextAndSetTrackResult;
  seek?: Maybe<PlaybackState>;
  sendMessage: ChatMessage;
  sendReaction: ReactionEvent;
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
  input: LeavePresenceInput;
};


export type MutationMarkOfflineArgs = {
  input: MarkOfflineInput;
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


export type MutationPlayQueueItemArgs = {
  input: PlayQueueItemInput;
};


export type MutationPlayTrackAtArgs = {
  input: PlayTrackAtInput;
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


export type MutationSendReactionArgs = {
  input: SendReactionInput;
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

export type PlayQueueItemInput = {
  autoPlay?: InputMaybe<Scalars['Boolean']['input']>;
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  queueItemId: Scalars['String']['input'];
};

export type PlayQueueItemResult = {
  __typename?: 'PlayQueueItemResult';
  playback?: Maybe<PlaybackState>;
  room?: Maybe<Room>;
};

export type PlayTrackAtInput = {
  autoPlay?: InputMaybe<Scalars['Boolean']['input']>;
  code: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  positionMs: Scalars['Int']['input'];
  trackId: Scalars['String']['input'];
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
  moments: Array<Moment>;
  reactions: Array<ReactionEvent>;
  room: Room;
  roomPresence: PresenceState;
  roomRecap: RoomRecap;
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


export type QueryMomentsArgs = {
  code: Scalars['String']['input'];
  limitBuckets?: InputMaybe<Scalars['Float']['input']>;
  trackId: Scalars['String']['input'];
};


export type QueryReactionsArgs = {
  code: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Float']['input']>;
  trackId: Scalars['String']['input'];
};


export type QueryRoomArgs = {
  code: Scalars['String']['input'];
};


export type QueryRoomPresenceArgs = {
  code: Scalars['String']['input'];
};


export type QueryRoomRecapArgs = {
  bestTracksLimit?: InputMaybe<Scalars['Int']['input']>;
  code: Scalars['String']['input'];
  momentsPerTrack?: InputMaybe<Scalars['Int']['input']>;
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

export type ReactionEvent = {
  __typename?: 'ReactionEvent';
  bucketMs?: Maybe<Scalars['Int']['output']>;
  clientEventId?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  emoji: Scalars['String']['output'];
  guestId: Scalars['String']['output'];
  id: Scalars['String']['output'];
  trackId: Scalars['String']['output'];
  trackPosMs: Scalars['Int']['output'];
};

export type RecapBestTrack = {
  __typename?: 'RecapBestTrack';
  moments: Array<RecapMoment>;
  reactionsCount: Scalars['Int']['output'];
  trackId: Scalars['String']['output'];
  youtubeVideo: YoutubeVideo;
};

export type RecapContributor = {
  __typename?: 'RecapContributor';
  count: Scalars['Int']['output'];
  guestId: Scalars['String']['output'];
};

export type RecapMoment = {
  __typename?: 'RecapMoment';
  bucketStartMs: Scalars['Int']['output'];
  count: Scalars['Int']['output'];
  topEmojis: Array<Scalars['String']['output']>;
  trackId: Scalars['String']['output'];
};

export type RecapTotals = {
  __typename?: 'RecapTotals';
  messages: Scalars['Int']['output'];
  reactions: Scalars['Int']['output'];
  tracksPlayed: Scalars['Int']['output'];
  uniqueMembers: Scalars['Int']['output'];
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

export type RoomRecap = {
  __typename?: 'RoomRecap';
  bestTracks: Array<RecapBestTrack>;
  code: Scalars['String']['output'];
  durationMs?: Maybe<Scalars['Int']['output']>;
  endedAt?: Maybe<Scalars['DateTime']['output']>;
  startedAt: Scalars['DateTime']['output'];
  topChatters: Array<RecapContributor>;
  topReactors: Array<RecapContributor>;
  topTrackAdders: Array<RecapContributor>;
  totals: RecapTotals;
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

export type SendReactionInput = {
  clientEventId?: InputMaybe<Scalars['String']['input']>;
  code: Scalars['String']['input'];
  emoji: Scalars['String']['input'];
  guestId: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
  trackPosMs: Scalars['Int']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  messageAdded: ChatMessage;
  playbackUpdated?: Maybe<PlaybackState>;
  presenceUpdated: PresenceState;
  queueUpdated: Room;
  reactionAdded: ReactionEvent;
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


export type SubscriptionReactionAddedArgs = {
  code: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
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


export type ChatMessagesQuery = { __typename?: 'Query', chatMessages: Array<{ __typename?: 'ChatMessage', id: string, code: string, guestId?: string | null, text: string, type: string, meta?: any | null, createdAt: any }> };

export type SendMessageMutationVariables = Exact<{
  input: SendMessageInput;
}>;


export type SendMessageMutation = { __typename?: 'Mutation', sendMessage: { __typename?: 'ChatMessage', id: string, code: string, guestId?: string | null, text: string, type: string, meta?: any | null, createdAt: any } };

export type MessageAddedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type MessageAddedSubscription = { __typename?: 'Subscription', messageAdded: { __typename?: 'ChatMessage', id: string, code: string, guestId?: string | null, text: string, type: string, meta?: any | null, createdAt: any } };

export type PresenceHeartbeatMutationVariables = Exact<{
  input: PresenceHeartbeatInput;
}>;


export type PresenceHeartbeatMutation = { __typename?: 'Mutation', presenceHeartbeat?: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } | null };

export type LeavePresenceMutationVariables = Exact<{
  input: LeavePresenceInput;
}>;


export type LeavePresenceMutation = { __typename?: 'Mutation', leavePresence?: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } | null };

export type PlayQueueItemMutationVariables = Exact<{
  input: PlayQueueItemInput;
}>;


export type PlayQueueItemMutation = { __typename?: 'Mutation', playQueueItem: { __typename?: 'PlayQueueItemResult', playback?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null, room?: { __typename?: 'Room', id: string, code: string, maxMembers: number, turnGuestId?: string | null, members: Array<{ __typename?: 'RoomMember', id: string, guestId: string, nickname: string, role: string, title?: string | null, avatar: string, joinedAt: any }>, queue?: Array<{ __typename?: 'QueueItem', id: string, trackId: string, order: number, addedByGuestId: string, youtubeVideo?: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null } | null }> | null } | null } };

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

export type MomentsQueryVariables = Exact<{
  code: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
  limitBuckets?: InputMaybe<Scalars['Float']['input']>;
}>;


export type MomentsQuery = { __typename?: 'Query', moments: Array<{ __typename?: 'Moment', trackId: string, bucketMs: number, total: number, topReactions: Array<{ __typename?: 'MomentReaction', emoji: string, count: number, guestIds: Array<string> }> }> };

export type ReactionsQueryVariables = Exact<{
  code: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Float']['input']>;
}>;


export type ReactionsQuery = { __typename?: 'Query', reactions: Array<{ __typename?: 'ReactionEvent', id: string, code?: string | null, guestId: string, trackId: string, bucketMs?: number | null, emoji: string, trackPosMs: number, createdAt?: any | null }> };

export type SendReactionMutationVariables = Exact<{
  input: SendReactionInput;
}>;


export type SendReactionMutation = { __typename?: 'Mutation', sendReaction: { __typename?: 'ReactionEvent', id: string, code?: string | null, guestId: string, trackId: string, emoji: string, trackPosMs: number, clientEventId?: string | null, createdAt?: any | null } };

export type MarkOfflineMutationVariables = Exact<{
  input: MarkOfflineInput;
}>;


export type MarkOfflineMutation = { __typename?: 'Mutation', markOffline?: { __typename?: 'PresenceState', code: string, onlineGuestIds: Array<string> } | null };

export type ReactionAddedSubscriptionVariables = Exact<{
  code: Scalars['String']['input'];
  trackId: Scalars['String']['input'];
}>;


export type ReactionAddedSubscription = { __typename?: 'Subscription', reactionAdded: { __typename?: 'ReactionEvent', id: string, bucketMs?: number | null, guestId: string, trackId: string, emoji: string, clientEventId?: string | null, trackPosMs: number } };

export type RoomRecapQueryVariables = Exact<{
  code: Scalars['String']['input'];
  bestTracksLimit?: InputMaybe<Scalars['Int']['input']>;
  momentsPerTrack?: InputMaybe<Scalars['Int']['input']>;
}>;


export type RoomRecapQuery = { __typename?: 'Query', roomRecap: { __typename?: 'RoomRecap', code: string, startedAt: any, endedAt?: any | null, durationMs?: number | null, totals: { __typename?: 'RecapTotals', tracksPlayed: number, messages: number, reactions: number, uniqueMembers: number }, bestTracks: Array<{ __typename?: 'RecapBestTrack', trackId: string, reactionsCount: number, youtubeVideo: { __typename?: 'YoutubeVideo', id: string, title: string, channelTitle: string, thumbnailUrl?: string | null, durationSec?: number | null }, moments: Array<{ __typename?: 'RecapMoment', trackId: string, bucketStartMs: number, count: number, topEmojis: Array<string> }> }>, topTrackAdders: Array<{ __typename?: 'RecapContributor', guestId: string, count: number }>, topChatters: Array<{ __typename?: 'RecapContributor', guestId: string, count: number }>, topReactors: Array<{ __typename?: 'RecapContributor', guestId: string, count: number }> } };

export type PlayTrackAtMutationVariables = Exact<{
  input: PlayTrackAtInput;
}>;


export type PlayTrackAtMutation = { __typename?: 'Mutation', playTrackAt?: { __typename?: 'PlaybackState', trackId?: string | null, isPlaying: boolean, positionMs: number, serverTs: number, updatedAt: any } | null };


export const CreateRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateRoomInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createRoom"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<CreateRoomMutation, CreateRoomMutationVariables>;
export const JoinRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"JoinRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"JoinRoomInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"joinRoom"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<JoinRoomMutation, JoinRoomMutationVariables>;
export const RoomStateDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RoomState"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomState"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"room"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"playback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"presence"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]}}]} as unknown as DocumentNode<RoomStateQuery, RoomStateQueryVariables>;
export const RoomUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"RoomUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]} as unknown as DocumentNode<RoomUpdatedSubscription, RoomUpdatedSubscriptionVariables>;
export const QueueUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"QueueUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"queueUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}}]}}]}}]} as unknown as DocumentNode<QueueUpdatedSubscription, QueueUpdatedSubscriptionVariables>;
export const PlaybackUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"PlaybackUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playbackUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PlaybackUpdatedSubscription, PlaybackUpdatedSubscriptionVariables>;
export const PresenceUpdatedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"PresenceUpdated"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"presenceUpdated"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<PresenceUpdatedSubscription, PresenceUpdatedSubscriptionVariables>;
export const RoomDeletedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"RoomDeleted"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomDeleted"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode<RoomDeletedSubscription, RoomDeletedSubscriptionVariables>;
export const ChatMessagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatMessages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessagesInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatMessages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"meta"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<ChatMessagesQuery, ChatMessagesQueryVariables>;
export const SendMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SendMessageInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"meta"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<SendMessageMutation, SendMessageMutationVariables>;
export const MessageAddedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"MessageAdded"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"messageAdded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"meta"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<MessageAddedSubscription, MessageAddedSubscriptionVariables>;
export const PresenceHeartbeatDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PresenceHeartbeat"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PresenceHeartbeatInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"presenceHeartbeat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<PresenceHeartbeatMutation, PresenceHeartbeatMutationVariables>;
export const LeavePresenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LeavePresence"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LeavePresenceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"leavePresence"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<LeavePresenceMutation, LeavePresenceMutationVariables>;
export const PlayQueueItemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PlayQueueItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlayQueueItemInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playQueueItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"room"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"maxMembers"}},{"kind":"Field","name":{"kind":"Name","value":"turnGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"queue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"addedByGuestId"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<PlayQueueItemMutation, PlayQueueItemMutationVariables>;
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
export const MomentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Moments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limitBuckets"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}},{"kind":"Argument","name":{"kind":"Name","value":"trackId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}}},{"kind":"Argument","name":{"kind":"Name","value":"limitBuckets"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limitBuckets"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"bucketMs"}},{"kind":"Field","name":{"kind":"Name","value":"total"}},{"kind":"Field","name":{"kind":"Name","value":"topReactions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"guestIds"}}]}}]}}]}}]} as unknown as DocumentNode<MomentsQuery, MomentsQueryVariables>;
export const ReactionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Reactions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reactions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}},{"kind":"Argument","name":{"kind":"Name","value":"trackId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"bucketMs"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"trackPosMs"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<ReactionsQuery, ReactionsQueryVariables>;
export const SendReactionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendReaction"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SendReactionInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendReaction"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"trackPosMs"}},{"kind":"Field","name":{"kind":"Name","value":"clientEventId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<SendReactionMutation, SendReactionMutationVariables>;
export const MarkOfflineDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MarkOffline"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkOfflineInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"markOffline"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"onlineGuestIds"}}]}}]}}]} as unknown as DocumentNode<MarkOfflineMutation, MarkOfflineMutationVariables>;
export const ReactionAddedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"ReactionAdded"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reactionAdded"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}},{"kind":"Argument","name":{"kind":"Name","value":"trackId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"bucketMs"}},{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"clientEventId"}},{"kind":"Field","name":{"kind":"Name","value":"trackPosMs"}}]}}]}}]} as unknown as DocumentNode<ReactionAddedSubscription, ReactionAddedSubscriptionVariables>;
export const RoomRecapDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RoomRecap"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"bestTracksLimit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"momentsPerTrack"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roomRecap"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}},{"kind":"Argument","name":{"kind":"Name","value":"bestTracksLimit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"bestTracksLimit"}}},{"kind":"Argument","name":{"kind":"Name","value":"momentsPerTrack"},"value":{"kind":"Variable","name":{"kind":"Name","value":"momentsPerTrack"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"endedAt"}},{"kind":"Field","name":{"kind":"Name","value":"durationMs"}},{"kind":"Field","name":{"kind":"Name","value":"totals"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tracksPlayed"}},{"kind":"Field","name":{"kind":"Name","value":"messages"}},{"kind":"Field","name":{"kind":"Name","value":"reactions"}},{"kind":"Field","name":{"kind":"Name","value":"uniqueMembers"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bestTracks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"reactionsCount"}},{"kind":"Field","name":{"kind":"Name","value":"youtubeVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"channelTitle"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnailUrl"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}},{"kind":"Field","name":{"kind":"Name","value":"moments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"bucketStartMs"}},{"kind":"Field","name":{"kind":"Name","value":"count"}},{"kind":"Field","name":{"kind":"Name","value":"topEmojis"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"topTrackAdders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"topChatters"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}},{"kind":"Field","name":{"kind":"Name","value":"topReactors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"guestId"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}}]}}]}}]} as unknown as DocumentNode<RoomRecapQuery, RoomRecapQueryVariables>;
export const PlayTrackAtDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PlayTrackAt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlayTrackAtInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"playTrackAt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"isPlaying"}},{"kind":"Field","name":{"kind":"Name","value":"positionMs"}},{"kind":"Field","name":{"kind":"Name","value":"serverTs"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<PlayTrackAtMutation, PlayTrackAtMutationVariables>;