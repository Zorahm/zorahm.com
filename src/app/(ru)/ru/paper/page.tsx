import { PaperPage } from "@/components/paper/PaperPage";
import { buildPaperMetadata } from "../../../shared";

export { ecoViewport as viewport } from "../../../shared";

export const metadata = buildPaperMetadata("ru");

export default function PaperRu() {
  return <PaperPage lang="ru" />;
}
