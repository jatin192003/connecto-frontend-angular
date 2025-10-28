export interface Post {
  id: string;
  userId: string;
  userName: string;
  userProfilePicture: string;
  content: string;
  image?: string;
  timestamp: Date;
  likes: string[]; // Array of user IDs who liked the post
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userProfilePicture: string;
  content: string;
  timestamp: Date;
}
