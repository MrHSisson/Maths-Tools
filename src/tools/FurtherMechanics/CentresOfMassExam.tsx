import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for ME. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function CentresOfMassExam() {
  return <ExamCanvas topic="ME" title="Centres of Mass and Moments Exam Questions" back="/further-mechanics#ME" builds={builds} />;
}
