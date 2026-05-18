import { ResultsView } from "@/components/results/ResultsView";

export default function ResultsPage({ params }: { params: { id: string } }) {
  return <ResultsView jobId={params.id} />;
}
