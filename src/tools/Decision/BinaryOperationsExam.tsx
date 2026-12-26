import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DG. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function BinaryOperationsExam() {
  return <ExamCanvas topic="DG" title="Binary Operations Exam Questions" back="/decision-overview#DG" builds={builds} />;
}
