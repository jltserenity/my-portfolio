/**
 * Mock content for the Broking "Package Summary" screen.
 * Values mirror the original 0000 – Reference package so the recreation
 * reads like a real record, kept in one place for easy editing.
 */

export const packageSummary = {
  eyebrow: "PACKAGE",
  title: "0000 – Reference",
  classOfBusiness: "Equine",
  organisation: "Organisation",
  period: "25 Jul 2019 – 24 Jul 2020",

  tabs: [
    "Summary",
    "Transaction",
    "Details",
    "Overview",
    "Comments",
    "Documents",
    "Work",
  ],

  generalDetails: {
    uniqueMarketReference: "129388480",
    underwriter: "Aaron Apple",
    completeness: 22,
    yoa: "2020",
    expiry: "01 Jul 2020",
    classes: ["Offshore", "Construction", "Business Interruption"],
  },

  periodPanel: {
    basis: "Claims Made During",
    progress: 42,
    inceptionDate: "04 Apr 2020",
    expiryDate: "03 Apr 2021",
  },

  limits: {
    topLimit: "Agg Deductible",
    limit: "GBP 550,000.00",
    excess: "GBP 40,000.00",
    deductible: "GBP 1,000.00",
  },

  organisations: {
    brokers: [
      { name: "Fedora Limited", isMain: true, detail: "380 · NIB" },
    ],
    insureds: [
      {
        name: "Companhia de Seguros",
        isMain: true,
        detail: "23 Rue Westood French Plaza Paris",
      },
    ],
  },

  wording: { wordings: 0, subjectivities: 1 },

  markets: [
    { name: "Allied Insurance Company", tags: ["Slip", "Lloyds"], share: "50 %" },
    { name: "LSX2 Reinsurance", tags: [], share: "50 %" },
  ],
} as const;

export type PackageSummary = typeof packageSummary;
