export type CommentContent = {
  text: string;
  image: string;
};

export type CommentItem = CommentContent & {
  id: string;
  author: string;
  date: string;
  likes: number;
};

// Edit
export type EditCommentContent = CommentContent & {
  id: string;
};
// future improvement: could add this
// export type GetCommentsParams = {
//   offset: number;
//   limit: number;
// };

export type GetCommentsResponse = {
  comments: CommentItem[];
};
