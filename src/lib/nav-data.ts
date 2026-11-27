export interface StateNavItem {
  slug: string;
  name: string;
  stateCode: string;
  region: "West Coast" | "Northeast" | "South" | "Midwest" | "Mountain West";
}

export interface CityNavItem {
  slug: string;
  name: string;
  shortName: string;
  stateSlug: string;
  stateCode: string;
  overlapWindow: string;
}

export interface CityServiceNavItem {
  slug: string;
  label: string;
}

export const STATE_NAV_ITEMS: StateNavItem[] = [
  { slug: "california", name: "California", stateCode: "CA", region: "West Coast" },
  { slug: "new-york", name: "New York", stateCode: "NY", region: "Northeast" },
  { slug: "texas", name: "Texas", stateCode: "TX", region: "South" },
  { slug: "florida", name: "Florida", stateCode: "FL", region: "South" },
  { slug: "washington", name: "Washington", stateCode: "WA", region: "West Coast" },
  { slug: "massachusetts", name: "Massachusetts", stateCode: "MA", region: "Northeast" },
  { slug: "illinois", name: "Illinois", stateCode: "IL", region: "Midwest" },
  { slug: "colorado", name: "Colorado", stateCode: "CO", region: "Mountain West" },
  { slug: "georgia", name: "Georgia", stateCode: "GA", region: "South" },
  { slug: "north-carolina", name: "North Carolina", stateCode: "NC", region: "South" },
  { slug: "virginia", name: "Virginia", stateCode: "VA", region: "South" },
  { slug: "pennsylvania", name: "Pennsylvania", stateCode: "PA", region: "Northeast" },
  { slug: "ohio", name: "Ohio", stateCode: "OH", region: "Midwest" },
  { slug: "michigan", name: "Michigan", stateCode: "MI", region: "Midwest" },
  { slug: "new-jersey", name: "New Jersey", stateCode: "NJ", region: "Northeast" },
  { slug: "arizona", name: "Arizona", stateCode: "AZ", region: "Mountain West" },
  { slug: "minnesota", name: "Minnesota", stateCode: "MN", region: "Midwest" },
  { slug: "tennessee", name: "Tennessee", stateCode: "TN", region: "South" },
  { slug: "maryland", name: "Maryland", stateCode: "MD", region: "Northeast" },
  { slug: "utah", name: "Utah", stateCode: "UT", region: "Mountain West" },
  { slug: "oregon", name: "Oregon", stateCode: "OR", region: "West Coast" },
  { slug: "missouri", name: "Missouri", stateCode: "MO", region: "Midwest" },
  { slug: "indiana", name: "Indiana", stateCode: "IN", region: "Midwest" },
  { slug: "wisconsin", name: "Wisconsin", stateCode: "WI", region: "Midwest" },
  { slug: "nevada", name: "Nevada", stateCode: "NV", region: "Mountain West" },
  { slug: "connecticut", name: "Connecticut", stateCode: "CT", region: "Northeast" },
  { slug: "south-carolina", name: "South Carolina", stateCode: "SC", region: "South" },
  { slug: "alabama", name: "Alabama", stateCode: "AL", region: "South" },
  { slug: "kentucky", name: "Kentucky", stateCode: "KY", region: "South" },
  { slug: "iowa", name: "Iowa", stateCode: "IA", region: "Midwest" },
  { slug: "delaware", name: "Delaware", stateCode: "DE", region: "Northeast" },
  { slug: "new-hampshire", name: "New Hampshire", stateCode: "NH", region: "Northeast" }
];

export const CITY_NAV_ITEMS: CityNavItem[] = [
  {
    slug: "new-york",
    name: "New York City",
    shortName: "New York",
    stateSlug: "new-york",
    stateCode: "NY",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    shortName: "Los Angeles",
    stateSlug: "california",
    stateCode: "CA",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    shortName: "San Francisco",
    stateSlug: "california",
    stateCode: "CA",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "san-diego",
    name: "San Diego",
    shortName: "San Diego",
    stateSlug: "california",
    stateCode: "CA",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "chicago",
    name: "Chicago",
    shortName: "Chicago",
    stateSlug: "illinois",
    stateCode: "IL",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "austin",
    name: "Austin",
    shortName: "Austin",
    stateSlug: "texas",
    stateCode: "TX",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "dallas",
    name: "Dallas",
    shortName: "Dallas",
    stateSlug: "texas",
    stateCode: "TX",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "houston",
    name: "Houston",
    shortName: "Houston",
    stateSlug: "texas",
    stateCode: "TX",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "seattle",
    name: "Seattle",
    shortName: "Seattle",
    stateSlug: "washington",
    stateCode: "WA",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "miami",
    name: "Miami",
    shortName: "Miami",
    stateSlug: "florida",
    stateCode: "FL",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    shortName: "Atlanta",
    stateSlug: "georgia",
    stateCode: "GA",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "boston",
    name: "Boston",
    shortName: "Boston",
    stateSlug: "massachusetts",
    stateCode: "MA",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "denver",
    name: "Denver",
    shortName: "Denver",
    stateSlug: "colorado",
    stateCode: "CO",
    overlapWindow: "4-5 hrs overlap (MT)"
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    shortName: "Phoenix",
    stateSlug: "arizona",
    stateCode: "AZ",
    overlapWindow: "4-5 hrs overlap (MST)"
  },
  {
    slug: "charlotte",
    name: "Charlotte",
    shortName: "Charlotte",
    stateSlug: "north-carolina",
    stateCode: "NC",
    overlapWindow: "4-6 hrs overlap (ET)"
  }
];

export const CITY_SERVICE_NAV_ITEMS: CityServiceNavItem[] = [
  { slug: "website-development", label: "Website Development" },
  { slug: "shopify-bigcommerce-development", label: "Shopify & BigCommerce" },
  { slug: "salesforce-consulting", label: "Salesforce Consulting" },
  { slug: "ios-app-development", label: "iOS App Development" },
  { slug: "android-app-development", label: "Android App Development" },
  { slug: "cross-platform-app-development", label: "Cross-Platform Apps" },
  { slug: "ui-ux-design", label: "UI/UX Design Services" },
  { slug: "plugins-extensions-development", label: "Plugins & Extensions" },
  { slug: "seo-technical-seo", label: "Technical SEO Agency" },
  { slug: "devops-consulting", label: "Cloud & DevOps" }
];
