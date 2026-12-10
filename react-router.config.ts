import type { Config } from "@react-router/dev/config";

import { packages } from "./app/data/packages";
import { routes } from "./app/data/routes";
import { services } from "./app/data/services";

export default {
  ssr: false,
  prerender: [
    "/",
    "/services",
    "/fleet",
    "/routes",
    "/packages",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    ...services.map((service) => `/services/${service.slug}`),
    ...routes.map((route) => `/routes/${route.slug}`),
    ...packages.map((tripPackage) => `/packages/${tripPackage.slug}`),
  ],
} satisfies Config;
