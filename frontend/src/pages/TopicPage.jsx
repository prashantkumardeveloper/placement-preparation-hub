import { useParams } from "react-router-dom";
import QuestionExplorer from "../components/QuestionExplorer";
import { dsaTopics } from "../data/dsa";
import { aptitudeTopics } from "../data/aptitude";
import { csTopics } from "../data/csFundamentals";
import { companies } from "../data/company";
import NotFound from "./NotFound";

const TOPIC_INDEX = {
  dsa: { items: dsaTopics, category: "DSA", backLink: "/dsa", backLabel: "Back to DSA Topics" },
  aptitude: { items: aptitudeTopics, category: "Aptitude", backLink: "/aptitude", backLabel: "Back to Aptitude" },
  cs: { items: csTopics, category: "CS Fundamentals", backLink: "/cs-fundamentals", backLabel: "Back to CS Fundamentals" },
  company: { items: companies, category: null, backLink: "/companies", backLabel: "Back to Companies" },
};

function TopicPage({ section }) {
  const { slug } = useParams();

  if (section === "resources") {
    return (
      <QuestionExplorer
        title="Placement Preparation Resources"
        subtitle="Curated DSA sheets, interview handbooks, and resume checklists."
        queryParams={{ category: "Resources" }}
        backLink="/companies"
        backLabel="Back to Companies"
      />
    );
  }

  const group = TOPIC_INDEX[section];
  if (!group) {
    return <NotFound />;
  }

  const match = group.items.find((item) => item.slug === slug);
  if (!match) {
    return <NotFound />;
  }

  if (section === "company") {
    return (
      <QuestionExplorer
        title={`${match.name} Preparation Questions`}
        subtitle={match.description}
        queryParams={{ company: match.name }}
        backLink={group.backLink}
        backLabel={group.backLabel}
      />
    );
  }

  return (
    <QuestionExplorer
      title={`${match.name} Questions`}
      subtitle={match.description}
      queryParams={{ category: group.category, topic: match.name }}
      backLink={group.backLink}
      backLabel={group.backLabel}
    />
  );
}

export default TopicPage;
