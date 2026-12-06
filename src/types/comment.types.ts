export interface VisitorComment {
  id: string;
  author_name: string;
  content: string;
  avatar_url: string | null;
  created_at: string;
}

export interface CreateCommentPayload {
  authorName: string;
  content: string;
  avatarFile?: File | null;
}

export interface FetchCommentsResult {
  comments: VisitorComment[];
  totalCount: number;
  hasMore: boolean;
}
