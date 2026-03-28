import { API_BASE_URL } from "../config";
import { PAGE_SIZE } from "../constants/pagination";
import { mockedComments } from "../mocks/mockedCommentData";
import { CREAT_SUCCESS, DELETE_SUCCESS, ErrorType } from "../constants/message";
import type { CommentContent, CommentItem } from "../models/comment";

/**
 * Potentially if the database becomes huge in the future, it is not a good idea to launch all the data
 * at once. It will cause slow loading. Set offset and limit in here for future expansion.
 *
 *
 */
export async function fetchComments(offset: number = 0, limit?: number) {
  console.log("fetchComments called");
  // future improvement
  if (limit) {
    const subset = mockedComments.comments.slice(
      offset,
      offset + limit,
    ) as CommentItem[];
    return subset;
  } else {
    try {
      console.log("API base URL: " + API_BASE_URL);
      const res = await fetch(`${API_BASE_URL}/comments`, {
        method: "GET",
      });

      if (!res.ok) {
        const err = new Error(
          `${ErrorType[res.status]} when fetch`,
        ) as Error & { status: string };

        throw err;
      }
      // could add schema validation in here
      const data = await res.json();
      const commentData = data.comments as CommentItem[];
      console.log("commentData from backend: ", commentData);
      return commentData;
    } catch (err) {
      if (err instanceof Error) {
        throw err;
      }

      throw new Error("Unknown error");
    }
  }
}

export async function addComment(newContent: CommentContent) {
  try {
    console.log("The payload to be sent: ", newContent);
    const res = await fetch(`${API_BASE_URL}/comments/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",

        // Can have Authorization
      },
      body: JSON.stringify(newContent),
    });
    // validation
    const payload = await res.json();

    console.log("add response payload: ", payload);
    return payload.comment as CommentItem;
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }

    throw new Error("Unknown error");
  }
}

export async function editComment(id: string, newContent: CommentContent) {
  try {
    console.log("editService input " + JSON.stringify(newContent));
    console.log("editService input id= " + id);
    const res = await fetch(`${API_BASE_URL}/comments/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newContent),
    });

    if (!res.ok) {
      const err = new Error(
        `${ErrorType[res.status]} when edit id=${id}`,
      ) as Error & { status: string };

      throw err;
    }

    const data = await res.json();
    console.log("edit response payload: ", data);
    // do schema validation

    // do data normalization if needed

    const normalizedData = data.comment as CommentItem;

    return normalizedData;
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }

    throw new Error("Unknown error");
  }
}

export async function deleteComment(id: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/comments/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      // defining a new type, status field is not provided in Typescript
      // however, should avoid this style when programming real project. Better to define a new type of Error somewhere
      // and initiate an instance of that customeError type
      const err = new Error(
        `${ErrorType[res.status]} when delete id=${id}`,
      ) as Error & { status: string };

      throw err;
    }
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }

    throw new Error("Unknown error");
  }
}
