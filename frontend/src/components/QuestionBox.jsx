function QuestionBox() {
  return (
    <div className="bg-[#161b22] border border-gray-700 rounded-2xl p-3 shadow-xl">

      <textarea
        placeholder="Ask anything about code..."
        className="w-full h-28 bg-transparent resize-none outline-none px-3 py-2 text-gray-200 placeholder-gray-600"
      />

      <div className="flex items-center justify-between px-2 pt-2">

        <button className="text-gray-500 hover:text-white text-sm">
          + Attach
        </button>

        <button className="w-10 h-10 rounded-xl bg-white text-black hover:bg-gray-200">
          ↑
        </button>

      </div>

    </div>
  );
}

export default QuestionBox;