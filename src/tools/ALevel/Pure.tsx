import Hub from "../../shared/components/ALevelHub";
import { course } from "./course";

export default function Pure() {
  return <Hub strand={course[0]} />;
}
