import {
  dryNeedlingCostFaq, dryNeedlingDuration, dryNeedlingExperience,
} from "./dry-needling-visit";
import { dryNeedlingOnlyPrice, firstVisitPrice, insuranceCostNote, standardFollowUpPrice } from "./visit-pricing";
import { dryNeedlingAftercareAnswer } from "./patient-care-answers";
import type { PillarPageData } from "./pillar-pages";

export const prpPage: PillarPageData = {
  visitDetails: {
    heading: "Before a PRP consultation",
    note: "Ask who will evaluate your joint or tendon and how much time to set aside. Request an estimate that covers the exam, blood draw, preparation and injection so you know which costs are included.",
  },
  path: "/prp-therapy-lafayette",
  breadcrumbLabel: "PRP Therapy",
  eyebrow: "Before an injection",
  h1: "PRP therapy in Lafayette, LA",
  seoTitle: "PRP Therapy in Lafayette, LA",
  seoDescription:
    "Considering platelet-rich plasma (PRP) for joint or tendon pain in Lafayette, LA? Learn how PRP is prepared, why results vary and what risks to discuss.",
  heroDescription:
    "Platelet-rich plasma (PRP) is made from your own blood. Before deciding on an injection, ask how much it might help your particular joint or tendon problem. Results vary.",
  heroPoints: [
    "Prepared from the patient’s own blood",
    "Growing research base for selected diagnoses, especially knee osteoarthritis",
    "Coordinated with rehabilitation and activity goals",
  ],
  overviewTitle: "PRP brings a targeted biologic option into a complete musculoskeletal plan.",
  overviewParagraphs: [
    "PRP uses a concentrated portion of a patient's own blood. A small blood sample is processed to separate a platelet-rich portion, which is then placed in a selected treatment area when clinically appropriate.",
    "PRP may be discussed for certain joint, tendon, or soft-tissue concerns, but the presence of pain alone does not establish candidacy. Alternatives, limitations, expected follow-up, and the role of rehabilitation should be considered before treatment.",
  ],
  serviceTitle: "How a PRP treatment decision is made.",
  serviceSteps: [
    {
      title: "Evaluate the condition",
      description:
        "The visit begins with a review of symptoms, diagnosis, function, prior treatment, relevant health factors, and the goals guiding care.",
    },
    {
      title: "Discuss candidacy",
      description:
        "The conversation should cover why PRP may or may not fit, reasonable alternatives, procedural considerations, and the uncertainty of individual response.",
    },
    {
      title: "Plan follow-up",
      description:
        "Activity guidance and rehabilitation may be coordinated with the procedure depending on the treated area and the broader recovery plan.",
    },
  ],
  whoTitle: "When might PRP be discussed?",
  whoDescription:
    "PRP may be considered for selected musculoskeletal problems after an appropriate evaluation. Not every patient or condition is a candidate, and no specific outcome can be assumed.",
  considerations: [
    { title: "Diagnosis", description: "The specific joint, tendon, or soft-tissue concern being evaluated." },
    { title: "Prior treatment", description: "What has already been tried and how the condition responded." },
    { title: "Health context", description: "Relevant history and factors that may affect procedural decisions." },
    { title: "Functional goals", description: "The activity and quality-of-life priorities shaping the plan." },
  ],
  conditionsDescription:
    "These are examples of musculoskeletal areas that may be evaluated when discussing PRP. A linked condition does not mean PRP will be recommended.",
  conditions: [
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
  ],
  approachDescription:
    "PRP is a supporting option within the regenerative medicine pillar. Depending on the patient, physical therapy, chiropractic care, activity modification, or another treatment may be recommended before, after, or instead of PRP.",
  relatedServices: [
    {
      title: "Regenerative Medicine",
      description: "The broader framework for evaluating advanced musculoskeletal options.",
      href: "/regenerative-cellular-therapy-lafayette",
    },
    {
      title: "Physical Therapy",
      description: "Individualized rehabilitation focused on mobility, strength, and function.",
      href: "/physical-therapy-lafayette",
    },
    {
      title: "Shockwave Therapy",
      description: "A non-injection option considered for selected tendon and soft-tissue concerns.",
      href: "/shockwave-therapy-lafayette",
    },
  ],
  faqs: [
    {
      question: "What does PRP stand for?",
      answer: "PRP stands for platelet-rich plasma. It refers to a concentrated portion prepared from a patient's own blood for use in a targeted procedure.",
    },
    {
      question: "Is every patient with joint or tendon pain a candidate?",
      answer: "No. Candidacy depends on the diagnosis, examination, health context, goals, prior care, and whether another option is more appropriate.",
    },
    {
      question: "Can rehabilitation be part of the plan?",
      answer: "Yes. Movement guidance or physical therapy may be coordinated when appropriate, with timing and progression based on the individual treatment plan.",
    },
  ],
  ctaTitle: "Start with a careful PRP candidacy evaluation.",
  ctaDescription:
    "Call Relief Plus to discuss whether a PRP consultation may be an appropriate next step for your musculoskeletal concern.",
};

export const ozonePage: PillarPageData = {
  visitDetails: {
    heading: "Before an ozone consultation",
    note: "Ask who will examine you and what alternatives you can discuss at that visit. Confirm how long the consultation takes and whether the quoted fee includes an injection.",
  },
  path: "/ozone-injection-therapy-lafayette",
  breadcrumbLabel: "Ozone Injection Therapy",
  eyebrow: "Evidence and safety",
  h1: "Ozone injections in Lafayette, LA",
  seoTitle: "Ozone Injection Therapy in Lafayette, LA",
  seoDescription:
    "Considering ozone injections in Lafayette, LA? Learn what the research on knee arthritis can tell you, where evidence is limited and what risks to discuss.",
  heroDescription:
    "An ozone injection uses a mixture of oxygen and ozone. Evidence is limited. Ask what the research shows for your condition, what the risks are and what other options you have.",
  heroPoints: [
    "A non-surgical option with growing clinical interest",
    "Diagnosis-specific selection and transparent evidence review",
    "Integration with rehabilitation or other care when appropriate",
  ],
  featureImage: {
    src: "/ozone-therapy-preparation-relief-plus.png",
    alt: "Ozone generator with a sterile drape and prepared clinical supplies at Relief Plus",
    caption: "The ozone system and clinical supplies are prepared before a selected procedure; this image does not show an injection being performed.",
  },
  overviewTitle: "Questions to ask before an ozone injection",
  overviewParagraphs: [
    "Ask your clinician to show you where they would inject the oxygen-ozone mixture and explain why they think that area is causing your pain.",
    "The studies cited here looked at people with knee osteoarthritis. Ask how closely the research matches your condition and how long any relief might last.",
    "Discuss the risks, cost and other options, including physical therapy. Choose a daily task, such as climbing stairs or getting out of a chair, to check at follow-up.",
  ],
  serviceTitle: "What an ozone visit may involve.",
  serviceSteps: [
    {
      title: "Focused assessment",
      description:
        "Symptoms, examination findings, the target area, prior care, health considerations, and treatment goals are reviewed first.",
    },
    {
      title: "Informed discussion",
      description:
        "The potential role of ozone, reasonable alternatives, procedural considerations, and limits are discussed before a decision is made.",
    },
    {
      title: "Targeted treatment plan",
      description:
        "If selected, the procedure and follow-up plan are tailored to the area being treated and the broader musculoskeletal strategy.",
    },
  ],
  whoTitle: "Who may be evaluated for ozone therapy?",
  whoDescription:
    "Patients with a defined, persistent musculoskeletal concern may benefit from a conversation about whether a targeted ozone procedure fits their diagnosis, prior response, goals, and broader recovery plan.",
  considerations: [
    { title: "Joint symptoms", description: "Persistent discomfort or limitation involving a specific joint." },
    { title: "Soft-tissue concerns", description: "Selected tendon, ligament, muscle, or trigger-point patterns." },
    { title: "Prior response", description: "How symptoms and function responded to previous care." },
    { title: "Available alternatives", description: "Whether rehabilitation or another treatment is a better fit." },
  ],
  conditionsDescription:
    "These condition pages reflect areas that may be part of an ozone evaluation. They do not establish candidacy or predict response.",
  conditions: [
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
  ],
  approachDescription:
    "Ozone injection therapy sits within the advanced regenerative pillar at Relief Plus. Chiropractic care, physical therapy, strengthening, or another option may be coordinated when those services better address movement and function.",
  relatedServices: [
    {
      title: "Regenerative Medicine",
      description: "A careful framework for deciding whether advanced care fits the patient.",
      href: "/regenerative-cellular-therapy-lafayette",
    },
    {
      title: "PRP Therapy",
      description: "A distinct injection-based option with its own candidacy considerations.",
      href: "/prp-therapy-lafayette",
    },
    {
      title: "Trigger Point Injections",
      description: "A focused option for selected localized muscular pain patterns.",
      href: "/trigger-point-injections-lafayette",
    },
  ],
  faqs: [
    {
      question: "Is ozone injection therapy appropriate for everyone?",
      answer: "No. Appropriateness depends on the condition, examination findings, health context, goals, prior care, and alternatives.",
    },
    {
      question: "Is ozone presented as a cure?",
      answer: "No. It is discussed as one advanced option for selected musculoskeletal concerns, without a guaranteed response or universal recommendation.",
    },
    {
      question: "Can ozone be coordinated with rehabilitation?",
      answer: "Yes, when appropriate. Rehabilitation may address mobility, strength, movement, and activity tolerance as part of the broader plan.",
    },
  ],
  ctaTitle: "Explore whether targeted ozone therapy fits your goals.",
  ctaDescription:
    "Call Relief Plus to schedule an evaluation and discuss whether ozone injection therapy reasonably fits your condition and goals.",
};

export const triggerPointPage: PillarPageData = {
  visitDetails: {
    heading: "Planning your first visit",
    note: "Ashton Reed, M.D., oversees selected injection care. When you call, confirm who will examine you, how long to allow and whether an injection would carry a separate fee.",
  },
  path: "/trigger-point-injections-lafayette",
  breadcrumbLabel: "Trigger Point Injections",
  eyebrow: "Muscle pain",
  h1: "Trigger point injections in Lafayette, LA",
  seoTitle: "Trigger Point Injections in Lafayette, LA",
  seoDescription:
    "Compare trigger point injections and dry needling in Lafayette, LA. Learn what a muscle exam involves and what to watch for after an injection.",
  heroDescription:
    "A trigger point injection delivers medicine into a tender area of a muscle. Your clinician examines you and discusses alternatives first.",
  heroPoints: [
    "Focused evaluation of the painful muscular area",
    "Use based on clinical findings rather than symptoms alone",
    "Coordination with movement-based care when appropriate",
  ],
  provider: {
    name: "Dr. Ashton Reed",
    href: "/dr-ashton-reed-md",
    description: "Ashton Reed, M.D., provides medical oversight for selected injection-based care at Relief Plus. A clinical evaluation determines whether a trigger-point injection, another treatment, or referral is appropriate.",
  },
  overviewTitle: "Localized muscle pain can be part of a larger pattern.",
  overviewParagraphs: [
    "A trigger point is a sensitive area within muscle that may contribute to local discomfort, pain felt elsewhere, tightness, or restricted movement. A trigger point injection places medication into a selected muscular area after clinical evaluation.",
    "The procedure may be one part of care. Joint motion, strength, movement habits, workload, and rehabilitation needs may also need attention when muscle pain is recurring or connected to a broader musculoskeletal problem.",
  ],
  serviceTitle: "How trigger point injections are considered.",
  serviceSteps: [
    {
      title: "Identify the pain pattern",
      description: "The examination considers the location, symptom behavior, muscle findings, movement, and other possible contributors." },
    {
      title: "Confirm appropriateness",
      description: "The clinician determines whether an injection, another treatment, or a different evaluation is the appropriate next step." },
    {
      title: "Coordinate follow-up",
      description: "Mobility work, rehabilitation, or another service may be used to address factors beyond the localized muscular area." },
  ],
  whoTitle: "When might an injection be discussed?",
  whoDescription:
    "Trigger point injections may be considered when a focused examination identifies a muscular pain pattern that reasonably fits this treatment.",
  considerations: [
    { title: "Localized tenderness", description: "A specific muscular area that reproduces familiar symptoms." },
    { title: "Referred discomfort", description: "Pain experienced beyond the primary sensitive area." },
    { title: "Movement restriction", description: "Muscle tightness associated with limited or uncomfortable motion." },
    { title: "Persistent muscle pain", description: "Symptoms that warrant a broader clinical assessment." },
  ],
  conditionsDescription:
    "Muscular trigger points may be evaluated alongside these conditions. The source of symptoms must be assessed before selecting treatment.",
  conditions: [
    { title: "Neck Pain", href: "/neck-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Headaches", href: "/headache-treatment-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
  ],
  approachDescription:
    "Trigger point injections are a supporting option within the advanced-treatment pillar. Chiropractic care or physical therapy may be coordinated when joint motion, strength, mobility, or movement patterns also need attention.",
  relatedServices: [
    {
      title: "Regenerative Medicine",
      description: "The broader advanced-care pillar and candidacy framework at Relief Plus.",
      href: "/regenerative-cellular-therapy-lafayette",
    },
    {
      title: "Dry Needling",
      description: "A distinct non-injection-medicine approach for selected muscular findings.",
      href: "/dry-needling-lafayette",
    },
    {
      title: "Physical Therapy",
      description: "Rehabilitation focused on movement, strength, function, and progression.",
      href: "/physical-therapy-lafayette",
    },
  ],
  faqs: [
    {
      question: "What is a trigger point?",
      answer: "It is a sensitive area within muscle that may be associated with localized pain, pain felt elsewhere, tightness, or restricted movement.",
    },
    {
      question: "Does every muscle knot need an injection?",
      answer: "No. The appropriate response depends on the examination, symptom pattern, contributing factors, and whether another treatment better fits the problem.",
    },
    {
      question: "How is a trigger-point injection different from dry needling?",
      answer: "A trigger-point injection uses a hollow needle to place an injectate into a selected muscular area. Dry needling uses a thin, solid filament needle and does not inject medication. The examination, clinician scope, risks, and treatment goal guide which option—if either—fits.",
    },
    {
      question: "Can rehabilitation still be important?",
      answer: "Yes. Rehabilitation may address mobility, strength, tolerance, and movement factors that an injection alone does not address.",
    },
  ],
  ctaTitle: "Start with a focused muscular evaluation.",
  ctaDescription:
    "Call Relief Plus to discuss persistent muscle pain and whether a trigger point injection evaluation may be appropriate.",
};

export const dryNeedlingPage: PillarPageData = {
  path: "/dry-needling-lafayette",
  breadcrumbLabel: "Dry Needling",
  eyebrow: "Shawn D. Johnston, D.C.",
  h1: "Dry needling in Lafayette, LA",
  seoTitle: "Dry Needling in Lafayette, LA",
  seoDescription:
    `Dry needling in Lafayette, LA. Your first visit is $${firstVisitPrice} cash. Follow-ups are $${dryNeedlingOnlyPrice} for dry needling alone or $${standardFollowUpPrice} with other treatments. No referral needed.`,
  heroDescription:
    "You don’t need a referral. If dry needling is right for you, Dr. Johnston can start treatment at your first visit.",
  visitDetails: {
    heading: "Cash prices and visit length",
    rates: [
      { name: "First visit", price: firstVisitPrice },
      { name: "Follow-up for dry needling only", price: dryNeedlingOnlyPrice },
      { name: "Follow-up with other treatments", price: standardFollowUpPrice },
    ],
    note: `${dryNeedlingDuration} ${insuranceCostNote}`,
  },
  heroPoints: [
    "A thin, solid needle targets a sensitive area in a muscle.",
    "No medicine is injected.",
    "Some people get short-term pain relief. Your response can vary.",
  ],
  provider: {
    name: "Dr. Shawn Johnston",
    href: "/dr-shawn-johnston-dc",
    description: `Shawn D. Johnston, D.C., provides dry needling at Relief Plus in Lafayette. ${dryNeedlingExperience}`,
  },
  featureImage: {
    src: "/dry-needling-shoulder-relief-plus.png",
    alt: "Shawn D. Johnston, D.C., performing dry needling for a patient’s shoulder at Relief Plus",
    caption: "Dr. Shawn Johnston has performed dry needling at more than 40,000 visits since his training in 2015.",
  },
  overviewTitle: "What is a trigger point?",
  definitionParagraphs: [
    "Dry needling uses a thin, solid filament needle placed into selected muscular or connective-tissue areas identified during an examination. No medication is injected.",
    "Dry needling and acupuncture both use thin needles, but they are distinct practices with different evaluation frameworks, treatment goals, and professional contexts. Dry needling at Relief Plus is used as a musculoskeletal technique alongside movement-focused care when appropriate.",
  ],
  overviewParagraphs: [
    "A trigger point is a tender spot in a tight band of muscle. Pressing on it may bring on a familiar ache right there or in another area. For example, you might feel an ache near your shoulder when a nearby muscle is pressed.",
    "Tenderness alone can’t tell you what’s causing your pain. Dr. Johnston also looks at how you move and when the pain occurs. You can discuss other options, including exercises, before deciding whether to try dry needling.",
  ],
  serviceTitle: "What happens at a dry needling appointment?",
  serviceSteps: [
    {
      title: "Describe the movement",
      description: "Tell Dr. Johnston which activity brings on the pain. He’ll ask about your health history and medications, check your movement and discuss risks and alternatives." },
    {
      title: "Know what you may feel",
      description: "If dry needling is appropriate and you choose it, Dr. Johnston places a thin needle into the selected muscle. You may feel pressure, a brief ache or a twitch. You can ask to stop." },
    {
      title: "Recheck the movement",
      description: "You may try the same reach or turn again. Discuss what changed, what to watch for afterward and which movements to practice at home." },
  ],
  whoTitle: "When may dry needling be considered?",
  whoDescription:
    "Dry needling may be discussed when muscular sensitivity, trigger points, or movement restriction are meaningful parts of the clinical picture.",
  considerations: [
    { title: "Muscular pain", description: "A localized or referred pattern linked to evaluated muscle findings." },
    { title: "Trigger points", description: "Sensitive muscular areas associated with familiar symptoms." },
    { title: "Movement restriction", description: "Tightness or discomfort that limits useful motion." },
    { title: "Rehabilitation needs", description: "A need to pair symptom-focused care with active progression." },
  ],
  conditionsDescription:
    "Dry needling may be one option considered while evaluating these concerns. The condition page itself does not establish that the technique is appropriate.",
  conditions: [
    { title: "Neck Pain", href: "/neck-pain-lafayette" },
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Headaches", href: "/headache-treatment-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Plantar Fasciitis", href: "/plantar-fasciitis-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
  ],
  approachDescription:
    "If dry needling makes it easier to move, you may be able to practice an exercise more comfortably. Depending on your goals, Dr. Johnston can discuss chiropractic care or coordinate with Jeanne Saucier, PT, for rehabilitation.",
  relatedServices: [
    {
      title: "Chiropractic Care",
      description: "Evaluation and care focused on joint motion, movement, and function.",
      href: "/chiropractic-adjustments-lafayette",
    },
    {
      title: "Physical Therapy",
      description: "See how Jeanne Saucier, PT, evaluates your movement and helps you plan exercises for daily activities, work or sport.",
      href: "/physical-therapy-lafayette",
    },
    {
      title: "Trigger Point Injections",
      description: "A distinct supporting option for selected localized muscular pain patterns.",
      href: "/trigger-point-injections-lafayette",
    },
  ],
  faqs: [
    { question: "What should I watch for after dry needling?", answer: dryNeedlingAftercareAnswer },
    dryNeedlingCostFaq,
    {
      question: "How long does a dry needling appointment take?",
      searchAliases: ["How long does dry needling take?", "How long is a dry needling session?", "Dry needling appointment length"],
      answer: `${dryNeedlingDuration} Allow extra time for your first exam or any other treatments.`,
    },
    {
      question: "Do I need a referral for dry needling?",
      searchAliases: ["Dry needling referral", "Can I schedule dry needling without a referral?"],
      answer: "No. You can call Relief Plus directly to schedule dry needling with Dr. Johnston. If you plan to use insurance, check whether your plan requires a referral or prior approval for coverage.",
    },
    {
      question: "Can I get dry needling on my first visit?",
      searchAliases: ["Dry needling first visit", "Can new patients get dry needling at their first appointment?"],
      answer: "Yes. Dr. Johnston will ask about your symptoms and check which movements hurt. If dry needling is appropriate and you want to try it, he can treat you during that visit.",
    },
    {
      question: "Is dry needling the same as acupuncture?",
      answer: "They are different techniques that both use thin needles. At Relief Plus, Dr. Johnston selects a muscle based on your symptoms and movement exam. You can ask him why he would target a particular spot.",
    },
    {
      question: "Does dry needling include an injection?",
      answer: "No medication is injected. The technique uses a thin, solid filament needle applied to selected musculoskeletal areas.",
    },
    {
      question: "What problems may be evaluated for dry needling?",
      answer: "Dry needling may be discussed when examined muscular sensitivity, trigger points, or movement restriction contribute to concerns such as neck, shoulder, back, hip, or plantar-heel pain. A symptom or diagnosis alone does not establish that dry needling is appropriate.",
    },
    {
      question: "Can dry needling be combined with exercise or rehabilitation?",
      answer: "Yes, when appropriate. Movement and rehabilitation often remain important for building capacity and addressing contributing factors.",
    },
  ],
  ctaTitle: "Schedule a dry needling visit in Lafayette.",
  ctaDescription:
    "Call Relief Plus and tell us if you’re coming in for dry needling alone or would like to discuss other care. We’ll help you set aside enough time.",
};

export const laserPage: PillarPageData = {
  visitDetails: {
    heading: "Your first laser appointment",
    note: "Dr. Johnston trained in Class IV laser therapy through LightForce. He’ll examine the area first. When booking, ask how much time to allow for the exam and laser session and what each costs.",
  },
  path: "/class-iv-laser-therapy-lafayette",
  breadcrumbLabel: "Class IV Laser Therapy",
  eyebrow: "Shawn D. Johnston, D.C.",
  h1: "Class IV laser therapy in Lafayette, LA",
  seoTitle: "Class IV Laser Therapy in Lafayette, LA",
  seoDescription:
    "Considering Class IV laser therapy in Lafayette, LA? Learn what a session feels like, why you wear eye protection and what to ask about cost.",
  heroDescription:
    "Dr. Johnston moves a handheld laser over the treatment area. You may feel warmth or very little. You and your clinician wear protective eyewear.",
  heroPoints: [
    "Ask why your clinician would use a laser for your symptoms.",
    "Ask what change you might notice and how to track it.",
    "Results vary. Discuss whether you also need exercises.",
  ],
  featureImage: {
    src: "/class-iv-laser-therapy-relief-plus.png",
    alt: "Shawn D. Johnston, D.C., providing Class IV laser therapy to a patient’s upper shoulder and lower neck area",
    caption: "Both clinician and patient wear laser safety eyewear during treatment.",
  },
  provider: {
    name: "Dr. Shawn Johnston",
    href: "/dr-shawn-johnston-dc",
    description: "Shawn D. Johnston, D.C., trained in Class IV laser therapy through LightForce. Ask him how he would measure any change in your pain or movement.",
  },
  overviewTitle: "How does Class IV laser therapy work?",
  overviewParagraphs: [
    "Class IV laser therapy is a form of photobiomodulation, a term used for the application of specific wavelengths of light to tissue. The device is applied externally over a selected musculoskeletal area.",
    "The treatment may be considered for certain pain or soft-tissue presentations, but response varies and the biological effects should not be treated as a guaranteed outcome. The underlying condition, examination, and broader recovery needs remain central.",
  ],
  serviceTitle: "What laser treatment may involve.",
  serviceSteps: [
    {
      title: "Select the treatment area",
      description: "The clinician evaluates the symptoms and condition before deciding whether laser is an appropriate supporting modality." },
    {
      title: "External application",
      description: "The laser applicator is moved over or positioned near the selected area according to the treatment plan and device protocol." },
    {
      title: "Reassess in context",
      description: "Response is considered alongside movement, function, exercise progression, and any other care being provided." },
  ],
  whoTitle: "When might laser therapy be considered?",
  whoDescription:
    "Laser therapy may be discussed for selected musculoskeletal concerns when a non-invasive supporting modality reasonably fits the examination and care plan.",
  considerations: [
    { title: "The diagnosis", description: "The specific musculoskeletal problem and structures involved." },
    { title: "Treatment goals", description: "What the patient is trying to regain or tolerate more comfortably." },
    { title: "Other care", description: "How laser may fit with active rehabilitation or hands-on treatment." },
    { title: "Clinical response", description: "Whether ongoing use remains reasonable as the plan progresses." },
  ],
  conditionsDescription:
    "Laser therapy may be considered while evaluating these concerns, but the presence of a condition does not predict benefit or replace individualized assessment.",
  conditions: [
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Back Pain", href: "/back-pain-lafayette" },
    { title: "Neck Pain", href: "/neck-pain-lafayette" },
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
    { title: "Plantar Fasciitis", href: "/plantar-fasciitis-lafayette" },
  ],
  approachDescription:
    "Laser therapy can support the chiropractic or physical therapy pillars when a non-invasive modality fits the plan. It does not replace examination, exercise progression, or treatment of relevant movement and strength limitations.",
  relatedServices: [
    {
      title: "Chiropractic Care",
      description: "Musculoskeletal evaluation and care focused on joint motion and function.",
      href: "/chiropractic-adjustments-lafayette",
    },
    {
      title: "Physical Therapy",
      description: "Rehabilitation designed around mobility, strength, and functional goals.",
      href: "/physical-therapy-lafayette",
    },
    {
      title: "Shockwave Therapy",
      description: "An acoustic-wave option considered for selected persistent soft-tissue concerns.",
      href: "/shockwave-therapy-lafayette",
    },
  ],
  faqs: [
    {
      question: "How much does Class IV laser therapy cost?",
      searchAliases: ["What is the cost of laser therapy?", "laser therapy cost", "Class 4 laser price", "how much is laser therapy"],
      answer: "Call 337-565-4200 for an estimate. Ask about the evaluation fee, the cost of each laser session and what your insurance plan may cover.",
    },
    {
      question: "What is photobiomodulation?",
      answer: "It is a term used for applying selected wavelengths of light to tissue. Class IV laser therapy is one device-based form used in musculoskeletal care.",
    },
    {
      question: "What does treatment feel like?",
      answer: "You may feel mild warmth or very little as the clinician moves the applicator over your skin. Tell the clinician if you feel uncomfortable.",
    },
    {
      question: "Does laser therapy replace rehabilitation?",
      answer: "No. When mobility, strength, or movement capacity needs attention, active rehabilitation may remain an important part of care.",
    },
  ],
  ctaTitle: "Consider laser therapy in the right context.",
  ctaDescription:
    "Call Relief Plus to schedule an evaluation and discuss whether Class IV laser therapy may fit your musculoskeletal care plan.",
};

export const shockwavePage: PillarPageData = {
  visitDetails: {
    heading: "Your first shockwave appointment",
    note: "Dr. Johnston has practiced chiropractic in Lafayette since 2008. Bring a list of exercises or treatments you’ve tried. Ask about the exam fee, the cost per session and how long to allow for each.",
  },
  path: "/shockwave-therapy-lafayette",
  breadcrumbLabel: "Shockwave Therapy",
  eyebrow: "Shawn D. Johnston, D.C.",
  h1: "Shockwave therapy in Lafayette, LA",
  seoTitle: "Shockwave Therapy in Lafayette, LA",
  seoDescription:
    "Heel or tendon pain? Learn how Dr. Johnston evaluates you for shockwave therapy in Lafayette, LA, what a visit feels like and how exercise fits.",
  heroDescription:
    "If heel or tendon pain keeps you from walking or running comfortably, Dr. Johnston can assess the cause and explain whether shockwave therapy fits your exercise plan.",
  heroPoints: [
    "A handheld device delivers sound waves through your skin.",
    "You may feel rapid tapping during treatment.",
    "Ask how to build back up to walking, work or sports.",
  ],
  provider: {
    name: "Dr. Shawn Johnston",
    href: "/dr-shawn-johnston-dc",
    description: "Shawn D. Johnston, D.C., evaluates musculoskeletal and soft-tissue concerns at Relief Plus and considers shockwave therapy only when the diagnosis, treatment target, and broader recovery plan support its use.",
  },
  overviewTitle: "How shockwave fits into a rehab plan",
  overviewParagraphs: [
    "Shockwave therapy delivers acoustic-wave energy through an applicator placed over a selected musculoskeletal area. Treatment parameters and the number of visits depend on the clinical presentation and individual plan.",
    "It may be considered when a tendon or soft-tissue problem has remained limiting, but it is not a guaranteed tissue-healing treatment. Load management, strength, mobility, and movement progression may remain central to recovery.",
  ],
  serviceTitle: "What shockwave treatment may involve.",
  serviceSteps: [
    {
      title: "Confirm the presentation",
      description: "The clinician evaluates the painful area, symptom behavior, load tolerance, movement, and whether shockwave fits the condition." },
    {
      title: "Apply acoustic waves",
      description: "An applicator delivers acoustic waves to the selected area using parameters chosen for the treatment plan." },
    {
      title: "Progress the broader plan",
      description: "Exercise, progressive loading, mobility work, or another service may be coordinated according to function and goals." },
  ],
  whoTitle: "When may shockwave therapy be considered?",
  whoDescription:
    "Shockwave may be discussed for selected persistent tendon and soft-tissue problems when examination findings and treatment goals support its use.",
  considerations: [
    { title: "Symptom duration", description: "How long the problem has persisted and how it has changed." },
    { title: "Load tolerance", description: "Which activities provoke symptoms and what the tissue currently tolerates." },
    { title: "Prior rehabilitation", description: "What loading, exercise, or other care has already been attempted." },
    { title: "Clinical fit", description: "Whether shockwave or another option best matches the presentation." },
  ],
  conditionsDescription:
    "These are common areas evaluated when considering shockwave therapy. A diagnosis or symptom location does not guarantee that treatment is appropriate.",
  conditions: [
    { title: "Tendonitis", href: "/tendonitis-treatment-lafayette" },
    { title: "Plantar Fasciitis", href: "/plantar-fasciitis-lafayette" },
    { title: "Shoulder Pain", href: "/shoulder-pain-lafayette" },
    { title: "Hip Pain", href: "/hip-pain-lafayette" },
    { title: "Knee Pain", href: "/knee-pain-lafayette" },
  ],
  approachDescription:
    "Shockwave therapy may support chiropractic or physical therapy care, especially when a persistent soft-tissue problem also requires mobility, strength, load management, or movement progression.",
  relatedServices: [
    {
      title: "Can shockwave help a meniscus tear?",
      description: "Read what the research says about pain relief, laser, and knee rehabilitation.",
      href: "/blog/shockwave-therapy-meniscus-tear",
    },
    {
      title: "Physical Therapy",
      description: "Progressive rehabilitation for strength, load tolerance, and function.",
      href: "/physical-therapy-lafayette",
    },
    {
      title: "Chiropractic Care",
      description: "Musculoskeletal care focused on joint motion, movement, and function.",
      href: "/chiropractic-adjustments-lafayette",
    },
    {
      title: "Class IV Laser Therapy",
      description: "A separate non-invasive modality considered within individualized care.",
      href: "/class-iv-laser-therapy-lafayette",
    },
  ],
  faqs: [
    {
      question: "What does shockwave therapy use?",
      answer: "It uses acoustic waves delivered through an external applicator to a selected musculoskeletal treatment area. It may also be described as extracorporeal shock wave therapy or ESWT.",
    },
    {
      question: "Is this page about kidney-stone or erectile-dysfunction treatment?",
      answer: "No. Relief Plus describes musculoskeletal shockwave therapy for selected tendon, plantar-fascia, and soft-tissue concerns. It does not provide kidney-stone lithotripsy or advertise shockwave treatment for erectile dysfunction on this page.",
    },
    {
      question: "Is shockwave appropriate for every tendon problem?",
      answer: "No. Appropriateness depends on the diagnosis, examination, symptom behavior, prior care, goals, and relevant health considerations.",
    },
    {
      question: "Can exercise still be part of treatment?",
      answer: "Yes. Progressive loading, mobility, and strength work may remain important for improving capacity and returning to activity.",
    },
  ],
  ctaTitle: "Evaluate a persistent tendon or soft-tissue problem.",
  ctaDescription:
    "Call Relief Plus to discuss whether shockwave therapy may be appropriate for your condition and recovery goals.",
};
