/**
 * Single source of truth for all verified engineering metrics across the site.
 * Consistent figures prevent conflicting claims in marketing copy, metadata, and case studies.
 */
export const SITE_METRICS = {
  // Uptime and reliability
  uptimeTrackRecord: "99.9%",
  
  // Performance targets
  targetLcp: "< 1.2s",
  targetCls: "< 0.05",
  targetInp: "< 200ms",
  
  // Delivery standards
  projectsShipped: "20+",
  clientCodeOwnership: "100%",
  testCoverageTarget: "85–90%",
  
  // Response & Support SLAs
  inquiryResponseTime: "Within 24 Hours",
  warrantyPeriod: "30-Day Defect Warranty",
  
  // Global overlap hours from Kolkata studio
  overlapHoursPst: "4–5 Hours Daily",
  overlapHoursEst: "4–6 Hours Daily",
  overlapHoursCst: "4–5 Hours Daily",
  
  // Engineering disciplines
  coreDisciplinesCount: "9"
} as const;
