import { dryNeedlingFollowUp, firstVisitPrice, insuranceCostNote } from "./visit-pricing";

export const dryNeedlingDuration = "Plan on about 15 minutes for dry needling alone.";

export const dryNeedlingExperience =
  "Dr. Johnston trained in dry needling through the American Dry Needling Association in 2015. Since then, he has personally performed dry needling at more than 40,000 visits.";

export const dryNeedlingCostFaq = {
  question: "How much does dry needling cost at Relief Plus?",
  searchAliases: ["Dry needling cost", "How much does dry needling cost?", "Dry needling price", "What do you charge for dry needling?"],
  answer: `The cash price is $${firstVisitPrice} for your first visit. ${dryNeedlingFollowUp} ${insuranceCostNote} Call 337-565-4200 to check your benefits.`,
};
