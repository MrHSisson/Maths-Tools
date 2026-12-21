import Hub from "./Hub";
import { course } from "./course";

export default function Pure() {
  return <Hub strand={course[0]} />;
}
