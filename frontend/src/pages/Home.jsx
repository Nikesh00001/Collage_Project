import { GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import QuestionBox from "../components/QuestionBox";

function Home() {
  const suggestions = [
    "What courses does ADTU offer?",
    "How much is the B.Tech CSE fee?",
    "What are the admission requirements?",
    "Are scholarships available?",
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-5xl flex-col items-center justify-center">
        <div className="mb-8 w-full max-w-3xl text-center sm:mb-10">
          <div className="mb-5 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#30363d] bg-[#161b22] shadow-lg shadow-blue-500/5">
              <GraduationCap
                size={25}
                className="text-blue-400"
              />
            </div>
          </div>

          <div className="mb-3 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            <Sparkles size={14} />
            ADTU University Guide
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Your questions about{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              ADTU
            </span>
            ,
            <br className="hidden sm:block" /> answered clearly.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl px-2 text-sm leading-6 text-gray-400 sm:text-base">
            Ask about courses, admissions, fees, scholarships, departments,
            campus life, and more. Get guidance based on available ADTU
            information.
          </p>
        </div>

        <div className="w-full max-w-3xl">
          <QuestionBox />
        </div>

        <div className="mt-7 w-full max-w-3xl">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-gray-600">
            Try asking
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                className="group flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-[#30363d] bg-[#11161d] px-4 py-3 text-left text-sm text-gray-400 transition hover:border-[#46515f] hover:bg-[#161b22] hover:text-gray-200"
              >
                <span>{suggestion}</span>

                <ArrowRight
                  size={16}
                  className="shrink-0 text-gray-600 transition group-hover:translate-x-1 group-hover:text-blue-400"
                />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-600">
          ADTU Assist can help you explore university information.
        </p>
      </div>
    </div>
  );
}

export default Home;