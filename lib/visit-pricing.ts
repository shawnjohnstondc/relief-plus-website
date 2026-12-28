// Shared by the service pages, price summaries and patient Q&A.
export const firstVisitPrice = 145;
export const standardFollowUpPrice = 74;
export const adjustmentOnlyPrice = 45;
export const dryNeedlingOnlyPrice = 65;
export const insuranceCostNote = "If you use insurance, what you pay depends on your coverage.";

export const chiropracticCostQuestion = "How much does a chiropractor cost in Lafayette without insurance?";
export const chiropracticCostAnswer =
  `At Relief Plus in Lafayette, the cash price for chiropractic care is $${firstVisitPrice} for your first visit, $${standardFollowUpPrice} for a standard follow-up and $${adjustmentOnlyPrice} for an adjustment only.`;

export const dryNeedlingFollowUp =
  `A follow-up costs $${dryNeedlingOnlyPrice} for dry needling alone or $${standardFollowUpPrice} total if you also receive other treatments.`;

export const dryNeedlingCashDetails =
  `the first visit is $${firstVisitPrice}. Follow-ups cost $${dryNeedlingOnlyPrice} for dry needling alone or $${standardFollowUpPrice} total with other treatments.`;

export const generalCostAnswer =
  `${chiropracticCostAnswer} For dry needling, ${dryNeedlingCashDetails} ${insuranceCostNote}`;

export const noReferralAnswer =
  "Dr. Shawn Johnston offers dry needling without a referral at Relief Plus in Lafayette, LA. He can start at your first visit if the exam shows it’s appropriate and you want to proceed. Check with your insurer about any prior approval needed for coverage.";

export const combinedCareAnswer =
  "Relief Plus offers chiropractic care and physical therapy under one roof at 112 Arabian Dr., Lafayette, LA 70507. Dr. Shawn Johnston provides chiropractic care and Jeanne Saucier, PT, provides physical therapy. You can see either provider or coordinate care with both when appropriate.";

export const carencroSciaticaAnswer =
  "Dr. Shawn Johnston evaluates sciatica at Relief Plus, 112 Arabian Dr., Lafayette, LA 70507, just across the street from Carencro. He checks your movement and nerve function to help decide whether to start care here or refer you for further evaluation.";

export const lafayetteShockwaveAnswer =
  "Relief Plus offers shockwave therapy at 112 Arabian Dr., Lafayette, LA 70507. Dr. Shawn Johnston examines the painful area and asks how walking, running or other activities affect your symptoms before recommending treatment.";
