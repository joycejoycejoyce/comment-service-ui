import { useEffect, useState } from "react";
import type {
  CommentContent,
  CommentItem,
  EditCommentContent,
} from "../models/comment";

type Props = {
  existingData: EditCommentContent | null;
  onSubmit: (data: CommentContent, id?: string) => void;
};

export default function CommentForm({ existingData, onSubmit }: Props) {
  const [text, setText] = useState(existingData?.text ?? "");
  const [image, setImage] = useState(existingData?.image ?? "");

  useEffect(() => {
    setText(existingData?.text ?? "");
    setImage(existingData?.image ?? "");
  }, [existingData]);

  function handleSubmit() {
    // should add some sanity checks here

    // should check if the content is changed. and only included changed field
    const newContent = {
      text: text,
      image: image,
    };

    // Edit
    if (existingData) {
      console.log("existing data id= " + existingData.id);
      onSubmit(newContent, existingData.id);
    } else {
      // Add
      onSubmit(newContent);
    }

    setText("");
    setImage("");
  }
  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <textarea
          className="min-h-[80px] resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        />
        <input
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          value={image}
          onChange={(e) => {
            setImage(e.target.value);
          }}
        />
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSubmit}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
