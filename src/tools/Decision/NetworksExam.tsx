import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DB. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function NetworksExam() {
  return <ExamCanvas topic="DB" title="Networks Exam Questions" back="/decision-overview#DB" builds={builds} />;
}
