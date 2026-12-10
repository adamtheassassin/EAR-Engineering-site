import ServicePage from "@/components/ServicePage";
import { serviceMetadata, serviceSchema } from "@/lib/service-page";
import { emergencyElectrician } from "./data";

export const metadata = serviceMetadata(emergencyElectrician);

export default function Page() {
    return <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(emergencyElectrician)) }} />
        <ServicePage data={emergencyElectrician} />
    </>;
}
