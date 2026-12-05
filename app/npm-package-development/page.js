import { ServicePage, serviceMetadata } from "../service-page";

export const metadata = serviceMetadata("npm-package-development");

export default function Page() {
  return <ServicePage slug="npm-package-development" />;
}
