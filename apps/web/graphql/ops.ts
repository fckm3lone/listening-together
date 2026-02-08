import { gql } from "@apollo/client";

export const CREATE_ROOM = gql`
  mutation CreateRoom($input: CreateRoomInput!) {
    createRoom(input: $input) {
      code
      maxMembers
      turnGuestId
      members {
        guestId
        nickname
        role
        title
        avatar
        joinedAt
      }
      queue {
        id
        trackId
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
    }
  }
`;

export const JOIN_ROOM = gql`
  mutation JoinRoom($input: JoinRoomInput!) {
    joinRoom(input: $input) {
      code
      maxMembers
      turnGuestId
      members {
        guestId
        nickname
        role
        title
        avatar
        joinedAt
      }
      queue {
        id
        trackId
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
    }
  }
`;

export const ROOM_STATE = gql`
  query RoomState($code: String!) {
    roomState(code: $code) {
      room {
        code
        maxMembers
        turnGuestId
        members {
          id
          guestId
          nickname
          role
          title
          avatar
          joinedAt
        }
        queue {
          id
          trackId
          order
          addedByGuestId
          youtubeVideo {
            id
            title
            channelTitle
            thumbnailUrl
            durationSec
          }
        }
      }
      playback {
        trackId
        isPlaying
        positionMs
        serverTs
        updatedAt
      }
      presence {
        code
        onlineGuestIds
      }
    }
  }
`;

export const ROOM_UPDATED = gql`
  subscription RoomUpdated($code: String!) {
    roomUpdated(code: $code) {
      id
      code
      maxMembers
      turnGuestId
      members {
        id
        guestId
        nickname
        role
        title
        avatar
        joinedAt
      }
      queue {
        id
        trackId
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
    }
  }
`;

export const QUEUE_UPDATED = gql`
  subscription QueueUpdated($code: String!) {
    queueUpdated(code: $code) {
      code
      queue {
        id
        trackId
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
      members {
        guestId
        nickname
        role
        title
        avatar
        joinedAt
      }
      maxMembers
      turnGuestId
    }
  }
`;

export const PLAYBACK_UPDATED = gql`
  subscription PlaybackUpdated($code: String!) {
    playbackUpdated(code: $code) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const PRESENCE_UPDATED = gql`
  subscription PresenceUpdated($code: String!) {
    presenceUpdated(code: $code) {
      code
      onlineGuestIds
    }
  }
`;

export const ROOM_DELETED = gql`
  subscription RoomDeleted($code: String!) {
    roomDeleted(code: $code) {
      code
      reason
    }
  }
`;

export const CHAT_MESSAGES = gql`
  query ChatMessages($input: ChatMessagesInput!) {
    chatMessages(input: $input) {
      id
      code
      guestId
      text
      type
      meta
      createdAt
    }
  }
`;

export const SEND_MESSAGE = gql`
  mutation SendMessage($input: SendMessageInput!) {
    sendMessage(input: $input) {
      id
      code
      guestId
      text
      type
      meta
      createdAt
    }
  }
`;

export const MESSAGE_ADDED = gql`
  subscription MessageAdded($code: String!) {
    messageAdded(code: $code) {
      id
      code
      guestId
      text
      type
      meta
      createdAt
    }
  }
`;

export const PRESENCE_HEARTBEAT = gql`
  mutation PresenceHeartbeat($input: PresenceHeartbeatInput!) {
    presenceHeartbeat(input: $input) {
      code
      onlineGuestIds
    }
  }
`;

export const LEAVE_PRESENCE = gql`
  mutation LeavePresence($input: LeavePresenceInput!) {
    leavePresence(input: $input) {
      code
      onlineGuestIds
    }
  }
`;

export const PLAY_QUEUE_ITEM = gql`
  mutation PlayQueueItem($input: PlayQueueItemInput!) {
    playQueueItem(input: $input) {
      playback {
        trackId
        isPlaying
        positionMs
        serverTs
        updatedAt
      }
      room {
        id
        code
        maxMembers
        turnGuestId
        members {
          id
          guestId
          nickname
          role
          title
          avatar
          joinedAt
        }
        queue {
          id
          trackId
          order
          addedByGuestId
          youtubeVideo {
            id
            title
            channelTitle
            thumbnailUrl
            durationSec
          }
        }
      }
    }
  }
`;

export const UPDATE_MEMBER_PROFILE = gql`
  mutation UpdateMemberProfile($input: UpdateMemberProfileInput!) {
    updateMemberProfile(input: $input) {
      code
      members {
        id
        guestId
        nickname
        role
        avatar
        title
        joinedAt
      }
    }
  }
`;

export const YOUTUBE_SEARCH = gql`
  query YoutubeSearch(
    $term: String!
    $limit: Int
    $pageToken: String
    $onlyMusic: Boolean
  ) {
    youtubeSearch(
      term: $term
      limit: $limit
      pageToken: $pageToken
      onlyMusic: $onlyMusic
    ) {
      items {
        id
        title
        channelTitle
        thumbnailUrl
        durationSec
      }
      nextPageToken
    }
  }
`;

export const YOUTUBE_VIDEO = gql`
  query YoutubeVideo($id: String!) {
    youtubeVideo(id: $id) {
      id
      title
      channelTitle
      thumbnailUrl
      durationSec
    }
  }
`;

export const ADD_TO_QUEUE = gql`
  mutation AddToQueue($input: AddToQueueInput!) {
    addToQueue(input: $input) {
      code
      queue {
        id
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
    }
  }
`;

export const REMOVE_FROM_QUEUE = gql`
  mutation RemoveFromQueue($input: RemoveFromQueueInput!) {
    removeFromQueue(input: $input) {
      code
      queue {
        id
        order
        addedByGuestId
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
      }
    }
  }
`;

export const NEXT_AND_SET_TRACK = gql`
  mutation NextAndSetTrack($input: NextAndSetTrackInput!) {
    nextAndSetTrack(input: $input) {
      next {
        reason
        trackId
        selectedByGuestId
      }
      playback {
        trackId
        isPlaying
        positionMs
        serverTs
        updatedAt
      }
      room {
        id
        code
        maxMembers
        turnGuestId
        members {
          id
          guestId
          nickname
          role
          title
          avatar
          joinedAt
        }
        queue {
          id
          trackId
          order
          addedByGuestId
          youtubeVideo {
            id
            title
            channelTitle
            thumbnailUrl
            durationSec
          }
        }
      }
    }
  }
`;

export const SET_CURRENT_TRACK = gql`
  mutation SetCurrentTrack($input: PlaybackCommandInput!) {
    setCurrentTrack(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const PLAY = gql`
  mutation Play($input: PlaybackCommandInput!) {
    play(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const PAUSE = gql`
  mutation Pause($input: PlaybackCommandInput!) {
    pause(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const SEEK = gql`
  mutation Seek($input: PlaybackCommandInput!) {
    seek(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const PLAYBACK_HEARTBEAT = gql`
  mutation PlaybackHeartbeat($input: PlaybackHeartbeatInput!) {
    playbackHeartbeat(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;

export const REPORT_TRACK_ENDED = gql`
  mutation ReportTrackEnded($input: ReportTrackEndedInput!) {
    reportTrackEnded(input: $input) {
      next {
        reason
        trackId
        selectedByGuestId
      }
      playback {
        trackId
        isPlaying
        positionMs
        serverTs
        updatedAt
      }
      room {
        id
        code
        turnGuestId
        maxMembers
        members {
          id
          guestId
          nickname
          role
          title
          avatar
          joinedAt
        }
        queue {
          id
          trackId
          order
          addedByGuestId
          youtubeVideo {
            id
            title
            channelTitle
            thumbnailUrl
            durationSec
          }
        }
      }
    }
  }
`;

export const MOMENTS = gql`
  query Moments($code: String!, $trackId: String!, $limitBuckets: Float) {
    moments(code: $code, trackId: $trackId, limitBuckets: $limitBuckets) {
      trackId
      bucketMs
      total
      topReactions {
        emoji
        count
        guestIds
      }
    }
  }
`;

export const REACTIONS = gql`
  query Reactions($code: String!, $trackId: String!, $limit: Float) {
    reactions(code: $code, trackId: $trackId, limit: $limit) {
      id
      code
      guestId
      trackId
      bucketMs
      emoji
      trackPosMs
      createdAt
    }
  }
`;

export const SEND_REACTION = gql`
  mutation SendReaction($input: SendReactionInput!) {
    sendReaction(input: $input) {
      id
      code
      guestId
      trackId
      emoji
      trackPosMs
      clientEventId
      createdAt
    }
  }
`;

export const MARK_OFFLINE = gql`
  mutation MarkOffline($input: MarkOfflineInput!) {
    markOffline(input: $input) {
      code
      onlineGuestIds
    }
  }
`;

export const REACTION_ADDED = gql`
  subscription ReactionAdded($code: String!, $trackId: String!) {
    reactionAdded(code: $code, trackId: $trackId) {
      id
      bucketMs
      guestId
      trackId
      emoji
      clientEventId
      trackPosMs
    }
  }
`;

export const ROOM_RECAP = gql`
  query RoomRecap($code: String!, $bestTracksLimit: Int, $momentsPerTrack: Int) {
    roomRecap(
      code: $code
      bestTracksLimit: $bestTracksLimit
      momentsPerTrack: $momentsPerTrack
    ) {
      code
      startedAt
      endedAt
      durationMs
      totals {
        tracksPlayed
        messages
        reactions
        uniqueMembers
      }
      bestTracks {
        trackId
        reactionsCount
        youtubeVideo {
          id
          title
          channelTitle
          thumbnailUrl
          durationSec
        }
        moments {
          trackId
          bucketStartMs
          count
          topEmojis
        }
      }
      topTrackAdders {
        guestId
        count
      }
      topChatters {
        guestId
        count
      }
      topReactors {
        guestId
        count
      }
    }
  }
`;

export const PLAY_TRACK_AT = gql`
  mutation PlayTrackAt($input: PlayTrackAtInput!) {
    playTrackAt(input: $input) {
      trackId
      isPlaying
      positionMs
      serverTs
      updatedAt
    }
  }
`;
