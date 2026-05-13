export const CITY_SERVICE_LEAD_STORAGE_KEY = "allAround_city_service_lead_v1";

export type CityServiceLeadPayload = {
  name: string;
  phone: string;
  message: string;
  serviceName: string;
  serviceSlug: string;
  cityName: string;
  citySlug: string;
  state: string;
};
