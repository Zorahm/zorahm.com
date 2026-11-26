import { PaperPage } from "@/components/paper/PaperPage";
import { buildPaperMetadata } from "../../shared";

export { ecoViewport as viewport } from "../../shared";

export const metadata = buildPaperMetadata("en");

export default function Paper() {
  return <PaperPage lang="en" />;
}
