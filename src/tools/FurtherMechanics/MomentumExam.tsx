import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for MB. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function MomentumExam() {
  return <ExamCanvas topic="MB" title="Momentum and Collisions Exam Questions" back="/further-mechanics#MB" builds={builds} />;
}
