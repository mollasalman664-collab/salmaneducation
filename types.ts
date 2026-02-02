
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  description: string;
  category: string;
  tags: string[];
}

export interface Comment {
  id: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  likes: number;
}

export type Category = 'All' | 'Tech' | 'Music' | 'AI' | 'Nature' | 'Gaming' | 'Education';
