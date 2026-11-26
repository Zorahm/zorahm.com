import { SpiritPage } from "@/components/spirit/SpiritPage";
import { buildSpiritMetadata } from "../../../shared";

export { ecoViewport as viewport } from "../../../shared";

export const metadata = buildSpiritMetadata("ru");

export default function SpiritRu() {
  return <SpiritPage lang="ru" />;
}
