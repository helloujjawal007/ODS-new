import type { Metadata } from "next";
import type { ComponentType } from "react";

export interface CustomLocationModule {
  default: ComponentType;
  metadata?: Metadata;
  generateMetadata?: () => Metadata | Promise<Metadata>;
}

import * as state_arizona from "./arizona";
import * as state_california from "./california";
import * as state_georgia from "./georgia";
import * as state_illinois from "./illinois";
import * as state_maryland from "./maryland";
import * as state_minnesota from "./minnesota";
import * as state_nebraska from "./nebraska";
import * as state_newJersey from "./new-jersey";
import * as state_newYork from "./new-york";
import * as state_pennsylvania from "./pennsylvania";
import * as state_tennessee from "./tennessee";
import * as state_texas from "./texas";
import * as city_nashvilleSalesforceConsulting from "./nashville-salesforce-consulting";
import * as city_houstonAndroidAppDevelopment from "./houston-android-app-development";
import * as city_chicagoSeoTechnicalSeo from "./chicago-seo-technical-seo";
import * as city_phoenixSeoTechnicalSeo from "./phoenix-seo-technical-seo";
import * as city_chicagoSalesforceConsulting from "./chicago-salesforce-consulting";
import * as city_atlantaUiUxDesign from "./atlanta-ui-ux-design";
import * as city_baltimoreUiUxDesign from "./baltimore-ui-ux-design";
import * as city_minneapolisUiUxDesign from "./minneapolis-ui-ux-design";
import * as city_phoenixShopifyBigcommerceDevelopment from "./phoenix-shopify-bigcommerce-development";
import * as city_losAngelesAndroidAppDevelopment from "./los-angeles-android-app-development";
import * as city_austinDevopsConsulting from "./austin-devops-consulting";
import * as city_austinIosAppDevelopment from "./austin-ios-app-development";
import * as city_austinAndroidAppDevelopment from "./austin-android-app-development";
import * as city_dallasUiUxDesign from "./dallas-ui-ux-design";
import * as city_bostonSalesforceConsulting from "./boston-salesforce-consulting";
import * as city_baltimoreShopifyBigcommerceDevelopment from "./baltimore-shopify-bigcommerce-development";
import * as city_sanDiegoAndroidAppDevelopment from "./san-diego-android-app-development";
import * as city_austinPluginsExtensionsDevelopment from "./austin-plugins-extensions-development";
import * as city_bostonPluginsExtensionsDevelopment from "./boston-plugins-extensions-development";

export const CUSTOM_STATE_PAGES: Record<string, CustomLocationModule> = {
  "arizona": state_arizona,
  "california": state_california,
  "georgia": state_georgia,
  "illinois": state_illinois,
  "maryland": state_maryland,
  "minnesota": state_minnesota,
  "nebraska": state_nebraska,
  "new-jersey": state_newJersey,
  "new-york": state_newYork,
  "pennsylvania": state_pennsylvania,
  "tennessee": state_tennessee,
  "texas": state_texas,
};

export const CUSTOM_CITY_SERVICE_PAGES: Record<string, CustomLocationModule> = {
  "tennessee/nashville/salesforce-consulting": city_nashvilleSalesforceConsulting,
  "texas/houston/android-app-development": city_houstonAndroidAppDevelopment,
  "illinois/chicago/seo-technical-seo": city_chicagoSeoTechnicalSeo,
  "arizona/phoenix/seo-technical-seo": city_phoenixSeoTechnicalSeo,
  "illinois/chicago/salesforce-consulting": city_chicagoSalesforceConsulting,
  "georgia/atlanta/ui-ux-design": city_atlantaUiUxDesign,
  "maryland/baltimore/ui-ux-design": city_baltimoreUiUxDesign,
  "minnesota/minneapolis/ui-ux-design": city_minneapolisUiUxDesign,
  "arizona/phoenix/shopify-bigcommerce-development": city_phoenixShopifyBigcommerceDevelopment,
  "california/los-angeles/android-app-development": city_losAngelesAndroidAppDevelopment,
  "texas/austin/devops-consulting": city_austinDevopsConsulting,
  "texas/austin/ios-app-development": city_austinIosAppDevelopment,
  "texas/austin/android-app-development": city_austinAndroidAppDevelopment,
  "texas/dallas/ui-ux-design": city_dallasUiUxDesign,
  "massachusetts/boston/salesforce-consulting": city_bostonSalesforceConsulting,
  "maryland/baltimore/shopify-bigcommerce-development": city_baltimoreShopifyBigcommerceDevelopment,
  "california/san-diego/android-app-development": city_sanDiegoAndroidAppDevelopment,
  "texas/austin/plugins-extensions-development": city_austinPluginsExtensionsDevelopment,
  "massachusetts/boston/plugins-extensions-development": city_bostonPluginsExtensionsDevelopment,
};
