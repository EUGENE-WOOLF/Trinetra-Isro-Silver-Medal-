import ChatSection from "@/components/ChatSection";
import AnalysisSection from "@/components/AnalysisSection";

export default function ChatPage() {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[1360px] h-[calc(100vh-120px)] flex gap-6">
        {/* LEFT PANEL */}
        <ChatSection />

        {/* RIGHT PANEL */}
        <AnalysisSection />
      </div>
    </div>
  );
}
