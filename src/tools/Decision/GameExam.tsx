import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DF. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function GameExam() {
  return <ExamCanvas topic="DF" title="Game Theory Exam Questions" back="/decision-overview#DF" builds={builds} />;
}
