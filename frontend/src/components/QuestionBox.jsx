import { ArrowUp } from "lucide-react";

function QuestionBox() {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#161b22] p-3 shadow-xl">
      <textarea
        placeholder="Ask anything about ADTU..."
        className="h-28 w-full resize-none bg-transparent px-3 py-2 text-sm text-gray-200 outline-none placeholder:text-gray-600 sm:text-base"
      />

      <div className="flex items-center justify-end px-2 pt-2">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition hover:bg-gray-200"
          aria-label="Ask question"
        >
          <ArrowUp size={19} />
        </button>
      </div>
    </div>
  );
}

export default QuestionBox;