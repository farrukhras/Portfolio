// Screens shown in the claims and finance case study carousel.
// Anonymised captures: client logo, user, provider names, IDs and amounts were
// swapped for generic values before capture. Add new ones the same way.
export type Screen = { src: string; alt: string; caption: string };

export const screens: Screen[] = [
  {
    src: "/screens/01-claim-intake.jpg",
    alt: "Claims upload wizard showing a grid of healthcare providers to choose from",
    caption: "Intake: pick the provider, then upload a batch of claims",
  },
  {
    src: "/screens/02-workflow-dashboard.jpg",
    alt: "Dashboard with pending work by stage: manual vetting, smart checking, medical review and manager approval",
    caption: "One queue for every stage, from vetting to manager approval",
  },
  {
    src: "/screens/03-claim-batches.jpg",
    alt: "Claim batches table with progress bars, scanning status and payment status",
    caption: "Batches: claims expected against received, scanning and payment status",
  },
  {
    src: "/screens/04-payment-approvals.jpg",
    alt: "Payments waiting for a check, approval or payment",
    caption: "Finance: payments waiting for a check, approval or payment",
  },
  {
    src: "/screens/05-finance-dashboard.jpg",
    alt: "Financial dashboard with KPI cards and charts of payments and hospital bills by ageing",
    caption: "Reporting: payments by month and hospital bills by ageing",
  },
];
