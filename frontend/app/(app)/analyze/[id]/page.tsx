import { AnalyzeRunClient } from "@/components/processing/AnalyzeRunClient";

export default function AnalyzeRunPage({ params }: { params: { id: string } }) {
  return <AnalyzeRunClient jobId={params.id} />;
}
