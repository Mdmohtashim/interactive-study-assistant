"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function PersonalizedStudyAssistantApp() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [selectedText, setSelectedText] = useState("");
  const [selectionQuestion, setSelectionQuestion] = useState("");

  const [selectionPosition, setSelectionPosition] = useState({
    x: 0,
    y: 0,
  });

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages, isLoading]);

  useEffect(() => {
    const handleTextSelection = () => {
      setTimeout(() => {
        const selection = window.getSelection()?.toString().trim();

        if (selection) {
          const range = window.getSelection()?.getRangeAt(0);

          if (range) {
            const rect = range.getBoundingClientRect();

            setSelectedText(selection);

            setSelectionPosition({
              x: rect.left + rect.width / 2,
              y: rect.top - 10,
            });
          }
        } else {
          setSelectedText("");
        }
      }, 100);
    };

    document.addEventListener("mouseup", handleTextSelection);

    return () => {
      document.removeEventListener("mouseup", handleTextSelection);
    };
  }, []);

  const formatAIResponse = (text: string) => {
    return text.trim();
  };

  const suggestedQuestions = [
    "Explain machine learning",
    "Create quiz from DBMS",
    "Summarize operating system",
    "Explain DSA in simple words",
  ];

  const sendSuggestedQuestion = (question: string) => {
    setUserInput(question);
  };

  const askSelectedText = async () => {
    if (!selectedText) return;

    const selectedPrompt = selectionQuestion.trim()
      ? `${selectionQuestion}\n\nSelected Text:\n${selectedText}`
      : `Explain this in simple words:\n\n${selectedText}`;

    const userMessage = {
      role: "user",
      text: selectedPrompt,
    };

    setChatMessages((prev) => [...prev, userMessage]);

    setSelectedText("");
    setSelectionQuestion("");

    setIsLoading(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/chat?prompt=${encodeURIComponent(
          selectedPrompt
        )}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      const aiMessage = {
        role: "assistant",
        text: formatAIResponse(data.response),
      };

      setChatMessages((prev) => [...prev, aiMessage]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Failed to process selected text.",
        },
      ]);
    }

    setIsLoading(false);
  };

  const sendMessage = async () => {
    if (!userInput.trim()) return;

    const userMessage = {
      role: "user",
      text: userInput,
    };

    setChatMessages((prev) => [...prev, userMessage]);

    const currentMessage = userInput;

    setUserInput("");

    setIsLoading(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/chat?prompt=${encodeURIComponent(
          currentMessage
        )}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      const aiMessage = {
        role: "assistant",
        text: formatAIResponse(data.response),
      };

      setChatMessages((prev) => [...prev, aiMessage]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Failed to connect to AI backend.",
        },
      ]);
    }

    setIsLoading(false);
  };

  return (
    <div className="h-screen bg-[#212121] text-white flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#171717] border-r border-[#2f2f2f] flex flex-col">
        <div className="p-3 border-b border-[#2f2f2f]">
          <button className="w-full flex items-center gap-3 bg-[#2f2f2f] hover:bg-[#3a3a3a] transition rounded-xl px-4 py-3 text-sm font-medium">
            <span className="text-lg">+</span>
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
          <div className="hover:bg-[#2a2a2a] transition rounded-lg px-3 py-3 cursor-pointer">
            New Conversation
          </div>
        </div>

        <div className="border-t border-[#2f2f2f] p-3">
          <div className="flex items-center gap-3 hover:bg-[#2a2a2a] transition rounded-xl p-3 cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center font-semibold">
              M
            </div>

            <div>
              <p className="text-sm font-medium">Your Workspace</p>
              <p className="text-xs text-zinc-400">
                AI Study Assistant
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col relative">
        <header className="h-14 border-b border-[#2f2f2f] flex items-center px-6 bg-[#212121]">
          <h1 className="text-sm font-medium text-zinc-300">
            AI Study Assistant
          </h1>
        </header>

        <section className="flex-1 overflow-y-auto pb-40">
          <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
            {chatMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center h-[60vh]">
                <h1 className="text-4xl font-semibold text-white mb-4">
                  What do you want to learn today?
                </h1>

                <p className="text-zinc-400 text-lg max-w-2xl leading-8 mb-8">
                  Ask questions, upload notes, generate quizzes, and learn with
                  your personalized AI study assistant.
                </p>

                <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => sendSuggestedQuestion(question)}
                      className="bg-[#2a2a2a] hover:bg-[#353535] transition border border-[#3a3a3a] rounded-2xl px-5 py-3 text-sm text-zinc-200"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-3xl rounded-3xl px-7 py-6 text-[16px] leading-9 shadow-xl border border-[#3a3a3a] ${
                    msg.role === "assistant"
                      ? "bg-[#2a2a2a]"
                      : "bg-[#303030]"
                  }`}
                >
                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#2a2a2a] rounded-2xl px-5 py-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce delay-100"></div>
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce delay-200"></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef}></div>

            {selectedText && (
              <div
                style={{
                  position: "fixed",
                  left: selectionPosition.x,
                  top: selectionPosition.y,
                  transform: "translate(-50%, -100%)",
                }}
                className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-2xl shadow-2xl p-3 z-[100] w-80"
              >
                <textarea
                  value={selectionQuestion}
                  onChange={(e) =>
                    setSelectionQuestion(e.target.value)
                  }
                  placeholder="Ask anything about selected text..."
                  rows={2}
                  className="w-full bg-transparent outline-none resize-none text-sm text-white placeholder:text-zinc-500 mb-3"
                />

                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={askSelectedText}
                  className="bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold hover:scale-105 transition"
                >
                  Ask AI
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Input */}
        <footer className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#212121] via-[#212121] to-transparent pt-10 pb-6 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#2f2f2f] border border-[#3a3a3a] rounded-3xl px-5 py-4 shadow-2xl flex items-end gap-3">
              <textarea
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask anything about your studies"
                rows={1}
                className="flex-1 bg-transparent resize-none outline-none text-[15px] placeholder:text-zinc-500"
              />

              <button
                onClick={sendMessage}
                disabled={isLoading}
                className="bg-white text-black hover:scale-105 transition rounded-full w-11 h-11 flex items-center justify-center font-bold"
              >
                ↑
              </button>
            </div>

            <p className="text-center text-xs text-zinc-500 mt-3">
              {isLoading
                ? "AI is thinking..."
                : "AI Study Assistant can make mistakes."}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
