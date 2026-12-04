import GuidePage from "@/app/components/GuidePage";
import { maderaMueblesGuideConfig } from "@/lib/madera-muebles-guide";
import { buildGuideMetadata } from "@/lib/guides";

export const metadata = buildGuideMetadata(maderaMueblesGuideConfig);

export default function MaderaParaMueblesPage() {
  return <GuidePage config={maderaMueblesGuideConfig} />;
}
