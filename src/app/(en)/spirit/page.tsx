import { SpiritPage } from "@/components/spirit/SpiritPage";
import { buildSpiritMetadata } from "../../shared";

export { ecoViewport as viewport } from "../../shared";

export const metadata = buildSpiritMetadata("en");

export default function Spirit() {
  return <SpiritPage lang="en" />;
}
