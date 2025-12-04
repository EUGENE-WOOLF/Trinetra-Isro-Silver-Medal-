import ChatSection from "@/components/tgComparison/tgComparisonChatSection";
import TgComparisonAnalysisSection from "@/components/tgComparison/tgComparisonAnalysisSection";

export default function TGComparisonChat() {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[1360px] h-[calc(100vh-120px)] flex gap-6">
        <ChatSection />
        <TgComparisonAnalysisSection />
      </div>
    </div>
  );
}
