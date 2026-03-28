import { useState } from "react";
import type { CommentItem } from "../models/comment";

type Props = {
  data: CommentItem;
  onSubmitEdit: (id: string) => void;
  onSubmitDelete: (id: string) => void;
};

export default function CommentCard({
  data,
  onSubmitEdit,
  onSubmitDelete,
}: Props) {
  function handleEdit() {
    if (onSubmitEdit) {
      onSubmitEdit(data.id);
    }
  }
  function handleDelete() {
    onSubmitDelete(data.id);
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-5 text-sm leading-6 text-gray-700">{data.text}</div>
      {data.image && (
        <div className="mb-5 flex justify-center rounded-lg border border-gray-200 bg-gray-50 p-2">
          <img
            src={data.image}
            alt="comment"
            className="max-h-48 max-w-xs object-contain"
          />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center text-sm">
          <span className="font-semibold text-red-900">{data.author}</span>

          <span className="ml-3 text-xs text-gray-500">{data.date}</span>
        </div>

        <span className="text-sm text-gray-500">Like by: {data.likes}</span>
      </div>

      <div className="flex gap-3">
        <button
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
          onClick={handleEdit}
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
