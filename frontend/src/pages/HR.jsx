import QuestionExplorer from "../components/QuestionExplorer";

function HR() {
  return (
    <QuestionExplorer
      title="HR & Behavioral Interview Questions"
      subtitle="Expand any question below to study model answers and STAR method talking points."
      queryParams={{ category: "HR" }}
      backLink="/dashboard"
      backLabel="Back to Dashboard"
    />
  );
}

export default HR;
