import React from "react";

const commentList = [
  {
    name: "Alice",
    text: "This video was really helpful. Thanks for explaining everything so clearly!",
    replies: [
      {
        name: "Bob",
        text: "I agree. The examples made it easy to understand.",
        replies: [
          {
            name: "Charlie",
            text: "Same here. I've been struggling with this topic for weeks.",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "David",
    text: "Can someone explain the difference between props and state?",
    replies: [
      {
        name: "Emma",
        text: "Props are passed from parent to child, while state is managed within the component.",
        replies: [
          {
            name: "David",
            text: "That makes sense now. Thank you!",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "Frank",
    text: "The UI design looks clean and modern.",
    replies: [
      {
        name: "Grace",
        text: "Tailwind CSS makes styling so much easier.",
        replies: [
          {
            name: "Henry",
            text: "Absolutely! Utility classes save a lot of time.",
            replies: [],
          },
          {
            name: "Isabella",
            text: "I switched from plain CSS recently and love it.",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "Jack",
    text: "Who's watching this in 2026? 😄",
    replies: [
      {
        name: "Karen",
        text: "Me! Still relevant and useful.",
        replies: [],
      },
    ],
  },
  {
    name: "Leo",
    text: "Great content. Looking forward to more React tutorials.",
    replies: [],
  },
];

const Comment = ({ comment }) => {
  return (
    <div className="flex gap-3 bg-gray-100 p-3 rounded-lg shadow-sm my-2">
      <img
        className="h-10 w-10 rounded-full"
        alt="user"
        src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
      />

      <div>
        <h3 className="font-bold text-gray-800">{comment.name}</h3>
        <p className="text-gray-700">{comment.text}</p>
      </div>
    </div>
  );
};

const CommentData = ({ data = [] }) => {
  return (
    <>
      {data.map((comment, index) => (
        <div key={index}>
          <Comment comment={comment} />

          {comment.replies?.length > 0 && (
            <div className="ml-8 pl-5 border-l border-gray-300">
              <CommentData data={comment.replies} />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

function CommentContainer() {
  return (
    <div className="m-5 p-4">
      <h1 className="text-2xl font-bold mb-4">Comments</h1>

      <CommentData data={commentList} />
    </div>
  );
}

export default CommentContainer;
