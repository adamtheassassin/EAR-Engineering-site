import ServicePage from "@/components/ServicePage";
import { serviceMetadata, serviceSchema } from "@/lib/service-page";
import { gateMotors } from "./data";

export const metadata = serviceMetadata(gateMotors);

export default function Page() {
    return <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(gateMotors, ["Brackenfell"])) }} />
        <ServicePage data={gateMotors} />
    </>;
}
