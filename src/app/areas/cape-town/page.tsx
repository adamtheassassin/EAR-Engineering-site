import AreaPage from "@/components/AreaPage";
import { areaMetadata } from "@/lib/area-page";
import { areaData } from "./data";

export const metadata = areaMetadata(areaData);

export default function Page() {
    return <AreaPage data={areaData} />;
}
