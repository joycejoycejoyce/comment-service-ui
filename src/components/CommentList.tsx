import { useEffect, useState } from "react";
import {
  addComment,
  deleteComment,
  editComment,
  fetchComments,
} from "../services/commentService";
import type {
  CommentContent,
  CommentItem,
  EditCommentContent,
} from "../models/comment";
import CommentCard from "./CommentCard";
import CommentForm from "./CommentForm";

export default function CommentList() {
  const [listData, setListData] = useState<CommentItem[]>([]);
  const [editData, setEditData] = useState<EditCommentContent | null>(null);
  useEffect(() => {
    fetchComments()
      .then((data) => {
        setListData(data);
      })
      .catch((e) => {
        // display error page
      });
  }, []);

  function handleCommentSubmit(content: CommentContent, commentId?: string) {
    // Edit mode
    if (commentId) {
      editComment(commentId, content).then((updatedComment) => {
        console.log(
          "Edit mode, handleCommentSubmit",
          JSON.stringify(updatedComment),
        );
        setListData((prev) =>
          prev.map((data) => (data.id === commentId ? updatedComment : data)),
        );

        setEditData(null);
      });
    } else {
      addComment(content)
        .then((data) => {
          setListData((prev) => [...prev, data]);
          setEditData(null);
        })
        .catch((e) => {
          // display error toast | alert
        });
    }
  }

  function handleUpdateComment(commentId: string) {
    const { text, image, id } = listData.find(
      (data) => data.id === commentId,
    ) as CommentItem;

    setEditData({ text, image, id });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDeleteComment(id: string) {
    deleteComment(id)
      .then(() => {
        setListData((prev) =>
          prev.filter((data) => {
            return data.id !== id;
          }),
        );
      })
      .catch((e) => {
        // show a toast | alert to display error to user
        // add logs
      });
  }
  return (
    <>
      <div className="mx-auto max-w-2xl px-4 py-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Comments</h1>
        </div>

        <CommentForm existingData={editData} onSubmit={handleCommentSubmit} />

        <div className="space-y-4">
          {listData.map((item) => (
            <CommentCard
              key={item.id}
              data={item}
              onSubmitEdit={handleUpdateComment}
              onSubmitDelete={handleDeleteComment}
            />
          ))}
        </div>
      </div>
    </>
  );
}
