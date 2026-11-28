export interface SuburbLocation {
  name: string;
  postcode: string;
  region: string;
  popular?: boolean;
}

export const BRISBANE_SUBURBS: SuburbLocation[] = [
  { name: "Brisbane CBD", postcode: "4000", region: "Central Business District", popular: true },
  { name: "Brisbane Western Suburbs", postcode: "4068", region: "Western Corridor", popular: true },
  { name: "Brisbane Southside", postcode: "4109", region: "Southern Region", popular: true },
  { name: "Redcliffe", postcode: "4020", region: "Redcliffe Peninsula", popular: true },
  { name: "Ipswich", postcode: "4305", region: "Ipswich Region", popular: true },
  { name: "Wynnum", postcode: "4178", region: "Bayside", popular: true },
  { name: "Caboolture", postcode: "4510", region: "Northern Corridor", popular: true },
  { name: "Gold Coast", postcode: "4217", region: "Gold Coast & Coastal", popular: true },
];
