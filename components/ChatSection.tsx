"use client";

export default function ChatSection() {
  return (
    <div className="flex-1 bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      {/* Chat title */}
      <div className="text-gray-200 text-lg font-medium flex items-center gap-2">
        <span className="text-xl">💬</span> Chat
      </div>

      {/* Chat message bubble */}
      <div className="bg-[#1a2333] rounded-xl p-4 text-gray-300 text-sm">
        Tell me what’s the Separation between Crops and Vegetation in the area.
      </div>

      {/* Response area */}
      <div className="bg-[#1a2333] rounded-xl p-6 flex-1">
        <p className="text-gray-400 text-sm mb-4">
          This is how Responses will be
        </p>

        <div className="bg-[#111827] rounded-2xl h-full w-full"></div>
      </div>

      {/* Query input */}
      <div className="flex items-center gap-3 mt-auto">
        <input
          className="flex-1 bg-[#1a2333] rounded-xl p-3 text-gray-200 outline-none text-sm"
          placeholder="Make a query"
        />
        <button className="bg-[#1a2333] rounded-xl w-10 h-10 flex items-center justify-center">
          ▶
        </button>
      </div>
    </div>
  );
}
