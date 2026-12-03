import { practicos } from "./practicos";
import type { SiteConfig } from "./types";

/**
 * Cliente activo. Para una nueva landing:
 *   1) copiá src/config/practicos.ts a src/config/<cliente>.ts
 *   2) importalo acá y asignalo a `site`
 *   3) poné las fotos en public/<cliente>/
 */
export const site: SiteConfig = practicos;
