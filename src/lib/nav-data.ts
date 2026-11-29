export interface StateNavItem {
  slug: string;
  name: string;
  stateCode: string;
  region: "West Coast" | "Northeast" | "South" | "Midwest" | "Mountain West" | "Pacific";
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
  { slug: "new-hampshire", name: "New Hampshire", stateCode: "NH", region: "Northeast" },
  { slug: "washington-dc", name: "Washington, D.C.", stateCode: "DC", region: "Northeast" },
  { slug: "arkansas", name: "Arkansas", stateCode: "AR", region: "South" },
  { slug: "nebraska", name: "Nebraska", stateCode: "NE", region: "Midwest" },
  { slug: "kansas", name: "Kansas", stateCode: "KS", region: "Midwest" },
  { slug: "idaho", name: "Idaho", stateCode: "ID", region: "Mountain West" },
  { slug: "louisiana", name: "Louisiana", stateCode: "LA", region: "South" },
  { slug: "oklahoma", name: "Oklahoma", stateCode: "OK", region: "South" },
  { slug: "rhode-island", name: "Rhode Island", stateCode: "RI", region: "Northeast" },
  { slug: "new-mexico", name: "New Mexico", stateCode: "NM", region: "Mountain West" },
  { slug: "maine", name: "Maine", stateCode: "ME", region: "Northeast" },
  { slug: "hawaii", name: "Hawaii", stateCode: "HI", region: "Pacific" },
  { slug: "alaska", name: "Alaska", stateCode: "AK", region: "Pacific" },
  { slug: "mississippi", name: "Mississippi", stateCode: "MS", region: "South" },
  { slug: "montana", name: "Montana", stateCode: "MT", region: "Mountain West" },
  { slug: "north-dakota", name: "North Dakota", stateCode: "ND", region: "Midwest" },
  { slug: "south-dakota", name: "South Dakota", stateCode: "SD", region: "Midwest" },
  { slug: "vermont", name: "Vermont", stateCode: "VT", region: "Northeast" },
  { slug: "west-virginia", name: "West Virginia", stateCode: "WV", region: "South" },
  { slug: "wyoming", name: "Wyoming", stateCode: "WY", region: "Mountain West" }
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
  },
  {
    slug: "san-jose",
    name: "San Jose",
    shortName: "San Jose",
    stateSlug: "california",
    stateCode: "CA",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "raleigh",
    name: "Raleigh",
    shortName: "Raleigh",
    stateSlug: "north-carolina",
    stateCode: "NC",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "nashville",
    name: "Nashville",
    shortName: "Nashville",
    stateSlug: "tennessee",
    stateCode: "TN",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    shortName: "Salt Lake City",
    stateSlug: "utah",
    stateCode: "UT",
    overlapWindow: "4-5 hrs overlap (MT)"
  },
  {
    slug: "minneapolis",
    name: "Minneapolis",
    shortName: "Minneapolis",
    stateSlug: "minnesota",
    stateCode: "MN",
    overlapWindow: "4-5 hrs overlap (CT)"
  },
  {
    slug: "philadelphia",
    name: "Philadelphia",
    shortName: "Philadelphia",
    stateSlug: "pennsylvania",
    stateCode: "PA",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "columbus",
    name: "Columbus",
    shortName: "Columbus",
    stateSlug: "ohio",
    stateCode: "OH",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "tampa",
    name: "Tampa",
    shortName: "Tampa",
    stateSlug: "florida",
    stateCode: "FL",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "portland",
    name: "Portland",
    shortName: "Portland",
    stateSlug: "oregon",
    stateCode: "OR",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "indianapolis",
    name: "Indianapolis",
    shortName: "Indianapolis",
    stateSlug: "indiana",
    stateCode: "IN",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "detroit",
    name: "Detroit",
    shortName: "Detroit",
    stateSlug: "michigan",
    stateCode: "MI",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "baltimore",
    name: "Baltimore",
    shortName: "Baltimore",
    stateSlug: "maryland",
    stateCode: "MD",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    shortName: "Las Vegas",
    stateSlug: "nevada",
    stateCode: "NV",
    overlapWindow: "4-5 hrs overlap (PT)"
  },
  {
    slug: "pittsburgh",
    name: "Pittsburgh",
    shortName: "Pittsburgh",
    stateSlug: "pennsylvania",
    stateCode: "PA",
    overlapWindow: "4-6 hrs overlap (ET)"
  },
  {
    slug: "kansas-city",
    name: "Kansas City",
    shortName: "Kansas City",
    stateSlug: "missouri",
    stateCode: "MO",
    overlapWindow: "4-5 hrs overlap (CT)"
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
