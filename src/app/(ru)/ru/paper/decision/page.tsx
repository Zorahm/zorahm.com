import { PaperDecisionPage } from "@/components/paper/decision/PaperDecisionPage";
import { buildPaperDecisionMetadata } from "../../../../shared";

export { ecoViewport as viewport } from "../../../../shared";

export const metadata = buildPaperDecisionMetadata("ru");

export default function PaperDecisionRu() {
  return <PaperDecisionPage lang="ru" />;
}
