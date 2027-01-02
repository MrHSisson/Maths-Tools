import TermsTab from "./TermsTab";
import { TAKEAWAYS, TERMS } from "./DB.terms";

export default function NetworkTerms() {
  return <TermsTab terms={TERMS} cards={TAKEAWAYS} />;
}
