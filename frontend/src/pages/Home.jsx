import QuestionBox from "../components/QuestionBox";

function Home() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6">

      <div className="w-full max-w-3xl text-center">

        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-3">
            AI DEVELOPMENT ASSISTANT
          </p>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            What are you building today?
          </h1>

          <p className="mt-4 text-gray-400">
            Ask questions, explore ideas, debug code, and build faster.
          </p>
        </div>

        <QuestionBox />

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-400 hover:bg-gray-800">
            Explain React hooks
          </button>

          <button className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-400 hover:bg-gray-800">
            Build REST API
          </button>

          <button className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-400 hover:bg-gray-800">
            Debug my code
          </button>
        </div>

      </div>

    </div>
  );
}

export default Home;