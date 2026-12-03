import ServicePage from "@/components/ServicePage";
import { serviceMetadata, serviceSchema } from "@/lib/service-page";
import { heatPump } from "./data";

export const metadata = serviceMetadata(heatPump);

export default function Page() {
    return <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(heatPump)) }} />
        <ServicePage data={heatPump} />
    </>;
}
