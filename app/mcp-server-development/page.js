import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("mcp-server-development");

export default function Page() {
  return <ServicePage slug="mcp-server-development" />;
}
