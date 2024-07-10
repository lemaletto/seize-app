import gql from 'graphql-tag';

const LyricsFragment = gql`
  fragment LyricsFragment on Lyrics {
    id
    userId
    title
    text {
      id
      index
      line
      likeCount
      meaning {
        id
        description
        userId
        accepted
      }
    }
    picture
    likes
    dislikes
    comments {
      id
      userId
      comment
      createdAt
      likes
    }
    shares
    createdAt
    categories
    score
    viewedCount
    soundtrackId
    hashtags
    locale
    restricted
    reportCount
    hidden
  }
`;

const UserFragment = gql`
  fragment UserFragment on User {
    id
    firstName
    lastName
    email
    password
    role
    picture
    artistName
    followings
    followers
    platform
    location
    createdAt
    bio
    interestedIn
    points
    lastSignIn
    lastActivity
    searchHistory
    hasNotificationsEnabled
    locale
    experience
    ban
    viewCount
    instagram
    twitter
    tiktok
    drafts {
      createdAt
      picture
      soundtrack
      text {
        index
        line
      }
      title
      id
    }
  }
`;

export {LyricsFragment, UserFragment};
