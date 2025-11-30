import { User } from '@/types/user.types';
import { Favorite } from '@/types/common.types';

export interface ProfileData {
  user: User;
  favorites: Favorite[];
  stats: {
    totalFavorites: number;
    joinDate: Date;
  };
}

export interface ProfileUpdatePayload {
  username?: string;
  email?: string;
}
