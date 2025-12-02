import ChatSection from "@/components/ChatSectionAgriChat";
import AnalysisSection from "@/components/AnalysisSectionAgriChat";

export default function AgriChatPage() {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[1360px] h-[calc(100vh-120px)] flex gap-6">
        <ChatSection />
        <AnalysisSection />
      </div>
    </div>
  );
}
