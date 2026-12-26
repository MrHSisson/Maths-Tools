import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for MD. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function CircularMotionExam() {
  return <ExamCanvas topic="MD" title="Circular Motion Exam Questions" back="/further-mechanics#MD" builds={builds} />;
}
