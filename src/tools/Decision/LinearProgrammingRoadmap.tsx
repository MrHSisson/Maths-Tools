import RoadmapPage from "../../shared/roadmap/RoadmapPage";
import { LINEAR_PROGRAMMING } from "../../roadmaps/linearProgramming";

// The Linear Programming roadmap page: the whole section as nested parts and topics with a tick on every step. The page is shared (src/shared/roadmap); the data is src/roadmaps/linearProgramming.ts.
export default function App() {
  return <RoadmapPage roadmap={LINEAR_PROGRAMMING} />;
}
