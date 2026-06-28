// Central registry of data-source adapters — used by the Trust / Sources page.
import { tourismKgMeta, isTourismKgLive } from "./tourismKgAdapter";
import { osmOverpassMeta } from "./osmOverpassAdapter";
import { wikimediaMeta, isWikimediaLive } from "./wikimediaAdapter";
import { weatherMeta, isWeatherLive } from "./weatherAdapter";
import { transportMeta, isTransportLive } from "./transportAdapter";

export * from "./tourismKgAdapter";
export * from "./osmOverpassAdapter";
export * from "./wikimediaAdapter";
export * from "./weatherAdapter";
export * from "./transportAdapter";

export interface AdapterStatus {
  name: string;
  purpose: string;
  status: "live" | "demo";
  detail: string;
}

export function getAdapterStatuses(): AdapterStatus[] {
  return [
    {
      name: tourismKgMeta.name,
      purpose: tourismKgMeta.purpose,
      status: isTourismKgLive() ? "live" : "demo",
      detail: `Configure ${tourismKgMeta.envKey} to go live. Currently serving curated seed data.`,
    },
    {
      name: osmOverpassMeta.name,
      purpose: osmOverpassMeta.purpose,
      status: "demo",
      detail: `${osmOverpassMeta.attribution}. Overpass queries are built but cached for the demo.`,
    },
    {
      name: wikimediaMeta.name,
      purpose: wikimediaMeta.purpose,
      status: isWikimediaLive() ? "live" : "demo",
      detail: wikimediaMeta.note,
    },
    {
      name: weatherMeta.name,
      purpose: weatherMeta.purpose,
      status: isWeatherLive() ? "live" : "demo",
      detail: "Deterministic seasonal forecast shown as a demo estimate.",
    },
    {
      name: transportMeta.name,
      purpose: transportMeta.purpose,
      status: isTransportLive() ? "live" : "demo",
      detail: transportMeta.note,
    },
  ];
}
