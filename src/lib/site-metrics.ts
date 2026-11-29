/**
 * Single source of truth for verified engineering facts and metrics across the site.
 * Consistent figures prevent conflicting claims in marketing copy, metadata, and case studies.
 */
export const FACTS = {
  // Contract & IP terms (aligned with /terms/)
  warrantyDays: 30,
  warrantyPeriod: "30-Day Defect Warranty",
  ipTerms: "Day 1 repository access; full IP transfer upon final payment",
  ipBadge: "Client Repository & IP Transfer",

  // Uptime & reliability
  uptimeTrackRecord: "99.9%",

  // Performance targets
  targetLcp: "< 1.2s",
  targetCls: "< 0.05",
  targetInp: "< 200ms",
  lighthouseTarget: "95+ (mobile target)",

  // Delivery standards
  projectsShipped: "20+",
  clientCodeOwnership: "Full",
  testCoverageTarget: "90%",
  timelineSummary: "2–4 weeks for focused builds; ~5 weeks for standard scopes",

  // Response & Support SLAs
  inquiryResponseTime: "Within 1 business day",
  replySlaBadge: "1 Business Day Reply",

  // Global overlap hours from Kolkata studio (computed per US timezone)
  overlapHoursET: "4–6 Hours Daily",
  overlapHoursCT: "4–5 Hours Daily",
  overlapHoursMT: "4–5 Hours Daily",
  overlapHoursPT: "4–5 Hours Daily",
  overlapHoursPst: "4–5 Hours Daily",
  overlapHoursEst: "4–6 Hours Daily",
  overlapHoursCst: "4–5 Hours Daily"
} as const;

export const SITE_METRICS = FACTS;
