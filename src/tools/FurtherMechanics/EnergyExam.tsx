import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for MC. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function EnergyExam() {
  return <ExamCanvas topic="MC" title="Work, Energy and Power Exam Questions" back="/further-mechanics#MC" builds={builds} />;
}
