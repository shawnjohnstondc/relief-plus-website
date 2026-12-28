// Keep the service page, homepage, and patient answers in sync.
export const firstVisitPrice = 145;
export const dryNeedlingOnlyPrice = 65;
export const standardFollowUpPrice = 74;

export const dryNeedlingDuration = "Plan on about 15 minutes for dry needling alone.";
export const insuranceCostNote = "If you use insurance, what you pay depends on your coverage.";

export const dryNeedlingExperience =
  "Dr. Johnston trained in dry needling through the American Dry Needling Association in 2015. Since then, he has personally performed dry needling at more than 40,000 visits.";

export const dryNeedlingCostFaq = {
  question: "How much does dry needling cost at Relief Plus?",
  searchAliases: ["Dry needling cost", "How much does dry needling cost?", "Dry needling price", "What do you charge for dry needling?"],
  answer: `The cash price is $${firstVisitPrice} for your first visit. A follow-up costs $${dryNeedlingOnlyPrice} for dry needling alone or $${standardFollowUpPrice} total if you also receive other treatments. ${insuranceCostNote} Call 337-565-4200 to check your benefits.`,
};
