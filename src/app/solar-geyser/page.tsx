import ServicePage from "@/components/ServicePage";
import { serviceMetadata, serviceSchema } from "@/lib/service-page";
import { solarGeyser } from "./data";

export const metadata = serviceMetadata(solarGeyser);

export default function Page() {
    return <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(solarGeyser)) }} />
        <ServicePage data={solarGeyser} />
    </>;
}
