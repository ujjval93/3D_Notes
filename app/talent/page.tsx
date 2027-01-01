import { catalog } from "../../scripts/catalog.mjs";
import { buildBank } from "../../scripts/talent/bank.mjs";
import bank from "./counts.json";
import Talent, { type Questions } from "./talent";

// Build from checked-in lesson data during rendering. No generated modules
// or extra network requests are needed when a student starts a paper.
export default function TalentPage() {
  const questions = Object.fromEntries(
    Object.keys(bank).map((grade) => [grade, buildBank(Number(grade), catalog)]),
  ) as Questions;
  return <Talent questions={questions} />;
}
