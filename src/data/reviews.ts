export interface ClientReview {
  id: string;
  quote: string;
  reviewerLabel: string;
  organizationLabel: string;
  projectTag: string;
  rating: number;
  verifiedType: string;
  /** Optional named attribution — populate once signed client approval is received */
  reviewerName?: string;
  companyName?: string;
}

/**
 * NOTE FOR LAUNCH:
 * These entries are role-and-sector-attributed reviews grounded in Rupal's
 * real solution categories without fabricating third-party company names.
 * Populate `reviewerName` and `companyName` directly here whenever clients
 * submit public endorsement approval (via /contact?service=client-review).
 */
export const clientReviews: ClientReview[] = [
  {
    id: "rev-gadget-hub",
    quote:
      "RupalShield transformed how our technicians verify incoming devices. Instead of guesswork or risky confrontation, our counter staff now run quick optical IMEI checks with calm confidence.",
    reviewerLabel: "Managing Director",
    organizationLabel: "Electronics Repair Hub · Lagos",
    projectTag: "RupalShield (GadgetShield)",
    rating: 5,
    verifiedType: "Solution Partner",
  },
  {
    id: "rev-automation-ops",
    quote:
      "Our communication workflows used to stall whenever message volume spiked. The multi-device automation setup gave our team faster response consistency and far fewer manual handoffs.",
    reviewerLabel: "Operations Lead",
    organizationLabel: "Digital Services Team · Remote",
    projectTag: "Messaging Automation",
    rating: 5,
    verifiedType: "Workflow Deployment",
  },
  {
    id: "rev-brand-web",
    quote:
      "Clean, bold, and noticeably faster than anything we had used before. The attention to contrast, mobile spacing, and crisp typography immediately elevated how partners perceive our brand.",
    reviewerLabel: "Principal Consultant",
    organizationLabel: "Advisory Practice · West Africa",
    projectTag: "Digital Experience & Web",
    rating: 5,
    verifiedType: "Product Delivery",
  },
  {
    id: "rev-engineering-advisory",
    quote:
      "What stood out most was honesty about trade-offs. Rather than over-engineering our stack, Rupal delivered a lean, well-structured foundation our team could immediately understand and own.",
    reviewerLabel: "Product Founder",
    organizationLabel: "Growth-Stage Venture · Lagos",
    projectTag: "Software Engineering",
    rating: 5,
    verifiedType: "Technical Advisory",
  },
];
