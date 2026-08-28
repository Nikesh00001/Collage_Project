function ChatHistory() {
  const chats = [
    {
      _id: "1",
      title: "How to learn React?",
    },
    {
      _id: "2",
      title: "Explain MongoDB",
    },
    {
      _id: "3",
      title: "Build RAG project",
    },
  ];

  return (
    <div className="space-y-1">
      <p className="text-gray-500 text-sm px-2 py-2">
        Previous chats
      </p>

      {chats.map((chat) => (
        <button
          key={chat._id}
          className="w-full text-left p-2 rounded-md hover:bg-gray-800 truncate"
        >
          {chat.title}
        </button>
      ))}
    </div>
  );
}

export default ChatHistory;