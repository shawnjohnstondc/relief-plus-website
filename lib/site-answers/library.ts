import { newYearDeductibleAnswer, outerHipPainAnswers } from "../outer-hip-pain-blog-post";
import { walkingLegPainAnswers } from "../spinal-stenosis-blog-post";
import { ankleInstabilityAnswers } from "../ankle-instability-blog-post";
import { neckImagingAskAnswers } from "../neck-imaging-answers";
import { approvedTreatmentAliases, approvedTreatmentForPath, approvedTreatmentHref } from "../approved-condition-treatment-answers";
import { sciaticaTreatmentAliases, sciaticaTreatmentAnswer, sciaticaTreatmentQuestion, sciaticaTreatmentSource } from "../sciatica-treatment-answer";
import { imagingAnswer, exerciseResponseAnswer, dryNeedlingAftercareAnswer } from "../patient-care-answers";
import { chiropracticReferralGuidance, patientPhysicalTherapyReferralGuidance } from "../referral-guidance";
import { backPainPage, neckPainPage, sciaticaPage, herniatedDiscPage, pinchedNervePage } from '../condition-pages';
import { phaseFiveConditionPages } from '../phase-five-condition-pages';
import { phaseSixConditionPages } from '../phase-six-condition-pages';
import { sportsInjuriesPage } from '../sports-injuries-page';
import { chiropracticPage, physicalTherapyPage, regenerativePage } from '../pillar-pages';
import { laserPage, dryNeedlingPage, shockwavePage, prpPage, ozonePage, triggerPointPage } from '../treatment-pages';
import { conflictingAddressFaq, outsideRecordsFaq, sciaticaDrivingFaq, sciaticaRoadTripPath, vaCommunityCareFaq } from "../nov23-patient-answers";
import { decompressionPage } from '../decompression-page';
import {
  carencroSciaticaAnswer, chiropracticCostQuestion, combinedCareAnswer,
  generalCostAnswer, lafayetteShockwaveAnswer, noReferralAnswer,
} from '../visit-pricing';

export const libraryPath = '/faq-lafayette/patient-questions' as const;
export type LibraryAnswer = { question: string; answer: string; aliases: string[]; source: string; extraLink?: { href: string; label: string } };
const item = (question: string, answer: string, aliases: string[] = [], source = '/contact', extraLink?: LibraryAnswer['extraLink']): LibraryAnswer => ({ question, answer, aliases, source, extraLink });

// The first searchable FAQ on each page already has a numbered link.
// Keep these together so new questions come after all three original links.
const treatmentQuestions = [physicalTherapyPage, dryNeedlingPage, laserPage].map(page =>
  page.faqs.flatMap(faq => faq.searchAliases
    ? [item(faq.question, faq.answer, faq.searchAliases, page.path + '#common-questions')]
    : []),
);

// Clinic policies are maintained here; clinical summaries below reuse the same
// source data as the condition and treatment pages so edits stay in sync.
export const answerGroups = [
  { id: 'visiting', title: 'Hours, location & appointments', items: [
    item('Are you open on Friday?', 'No. Relief Plus is closed on Friday.', ['Friday hours', 'Do you see patients Fridays?']),
    item('Are you open on Saturday or Sunday?', 'No. Relief Plus is closed on Saturday and Sunday.', ['Are you open weekends?', 'Saturday hours', 'Sunday hours']),
    item('What are your office hours?', 'Monday and Wednesday: 7:00 AM–4:00 PM.\n\nTuesday and Thursday: 8:30 AM–4:00 PM.\n\nFriday, Saturday and Sunday: closed. We stay open through lunch.', ['When are you open?', 'What time do you open and close?', 'Business hours']),
    item('What are your Monday hours?', 'Relief Plus is open Monday from 7:00 AM to 4:00 PM, including lunch.', ['Are you open Monday?', 'When do you close Monday?']),
    item('What are your Tuesday hours?', 'Relief Plus is open Tuesday from 8:30 AM to 4:00 PM, including lunch.', ['Are you open Tuesday?', 'When do you close Tuesday?']),
    item('What are your Wednesday hours?', 'Relief Plus is open Wednesday from 7:00 AM to 4:00 PM, including lunch.', ['Are you open Wednesday?', 'When do you close Wednesday?']),
    item('What are your Thursday hours?', 'Relief Plus is open Thursday from 8:30 AM to 4:00 PM, including lunch.', ['Are you open Thursday?', 'When do you close Thursday?']),
    item('Do you close for lunch?', 'Relief Plus stays open through lunch on its regular operating days, Monday through Thursday.', ['Are you open at lunch?', 'Lunch hours']),
    item('Are you open on holidays?', 'Holiday hours or temporary schedule changes can differ from regular hours. Call 337-565-4200 to confirm the schedule for a specific holiday.'),
    item('Where are you located?', 'Relief Plus is at 112 Arabian Dr., Lafayette, LA 70507.', ["Where are ya’ll located?", 'What is your address?', 'Where is your office?', 'How do I get to Relief Plus?']),
    item('Are you in Carencro?', 'Our clinic is at 112 Arabian Dr., Lafayette, LA 70507. We serve patients from Carencro and the surrounding Acadiana area.', ['Do you serve Carencro?']),
    item('How do I make an appointment?', 'Call Relief Plus at 337-565-4200 to schedule an appointment.', ['How do I book a visit?', 'Schedule an appointment', 'Can I make an appointment?']),
    item('Can I book online?', 'Appointments are scheduled by phone at 337-565-4200. This website does not offer online booking.', ['Do you have online scheduling?']),
    item('Do you take walk-ins?', 'Call 337-565-4200 before coming in without an appointment to check whether we can see you. Same-day availability can vary.', ['Do you accept walkins?', 'Can I walk in?', 'Do I need an appointment?']),
    item('Can I get a same-day appointment?', 'Call 337-565-4200 to ask about same-day availability. The website does not show live openings or guarantee an appointment today.', ['Can you see me today?', 'Are you accepting appointments today?']),
    item('Can the Ask Anything bar book or change my appointment?', 'Call 337-565-4200 to book, cancel or change an appointment. Ask Anything does not access the office schedule or change a visit.', ['Can you reschedule my appointment?', 'Can I cancel an appointment here?', 'Can this chat book me?']),
    item('Can Ask Anything tell me what is wrong or see my chart?', 'Ask Anything provides general information, not a personal diagnosis or access to your medical record. Call 337-565-4200 for questions about your care. Please keep private medical details out of this search.', ['Can you access my medical records?', 'Can this chat diagnose me?', 'Do you know my treatment plan?'], '/faq-lafayette'),
    item('What is your phone number?', 'Call Relief Plus at 337-565-4200.', ['How do I call you?', 'Telephone number']),
    item('What is your email address?', 'The clinic email is info@myreliefplus.com. Please do not send private medical information through ordinary email.', ['How do I email you?']),
    item('Where should my doctor fax a referral?', 'Referrals can be faxed to Relief Plus at 337-565-4201.', ['What is your fax number?']),
    item(conflictingAddressFaq.question, conflictingAddressFaq.answer, ['old Carencro address', 'which Relief Plus address', 'conflicting clinic address']),
    item(outsideRecordsFaq.question, outsideRecordsFaq.answer, ['send MRI report', 'upload imaging', 'email my records', 'can I send you my MRI results', 'how do I share outside medical records'], '/contact', { href: '#first-visit', label: 'What to bring to a first visit' }),
    item('Are you accepting new patients?', 'Call 337-565-4200 to ask about the next opening for a new patient. Tell us what you’d like help with so we can help you choose a visit.', ['Can I become a patient?', 'Taking new patients', 'New patient availability'], '/new-patients'),
    item('How do I confirm an existing appointment?', 'Call 337-565-4200 to confirm your appointment date and time. This search cannot see your appointment or patient record.', ['When is my appointment?', 'Check my appointment time']),
    item('How do I cancel or reschedule an appointment?', 'Call 337-565-4200 to change or cancel a visit, or to let the office know you’re running late. This search cannot change the schedule.', ['How do I change my appointment?', 'I am running late', 'Cancel an appointment']),
    item('How long does a visit take?', 'The time to set aside depends on the visit. Call 337-565-4200 and ask how long to allow for your appointment and any paperwork.', ['How long is a first appointment?', 'How much time should I allow for a visit?'], '/new-patients'),
    item('When can I see a specific provider?', 'Call 337-565-4200 for a provider’s schedule or the earliest or latest available appointment. Office hours don’t show which appointments are open.', ['What time is the last appointment?', 'When is Dr. Johnston in?', 'What days is the physical therapist in?'], '/team'),
  ] },
  { id: 'first-visit', title: 'Your first visit', items: [
    item('Do you adjust on the first visit?', 'An adjustment isn’t automatic. We examine you first and discuss your options. Treatment can start at that visit if it’s safe, appropriate and you agree.', ['Do you adust on the first visit?', 'Will I get adjusted at my first appointment?', 'Do you treat on the first visit?', 'Will I receive treatment the same day?', 'First visit treatment'], '/new-patients#first-visit'),
    item('What happens at my first visit?', 'We discuss your symptoms, health history, previous care and goals, then examine the relevant movement, joints and nerve function.\n\nWe explain your options. If you agree and it’s safe and appropriate, treatment can start at the first visit.', ['What should I expect at my first appointment?', 'New patient visit'], '/new-patients#first-visit'),
    item('What should I bring to my first visit?', 'Bring a medication list and notes about your symptoms and previous care. Bring your insurance information if you want us to check your plan. If you already have X-rays or an MRI, call 337-565-4200 for instructions on sharing them.', ['What do I bring?', 'First visit paperwork'], '/new-patients#what-to-bring'),
    item('Do I need to choose a treatment before I come in?', 'You can start with what hurts and which activities are difficult. Call 337-565-4200 and describe your concern. An assessment helps determine which type of care fits.', ['I do not know which treatment I need', 'I don’t know where to start', 'What if I don’t know what’s wrong?', 'Which service should I choose?'], '/faq-lafayette'),
    item('Will I be adjusted at every visit?', 'Not necessarily. Adjustments depend on the examination, whether they are appropriate, your preference and your response to care. Exercise, physical therapy or another approach may be a better fit.', ['Does every visit include an adjustment?'], '/faq-lafayette'),
    item('How many visits will I need?', 'The number of visits depends on your condition, examination, goals and response to care. Progress is reassessed rather than assuming everyone needs the same number of visits.', ['How long will treatment take?', 'How many treatments do I need?'], '/chiropractic-adjustments-lafayette'),
    item('Do I need X-rays or an MRI before treatment?', imagingAnswer, ['Is imaging always required?', 'Do all patients need X-rays?', 'Do I need an MRI before starting care for back pain?', 'Can I start care without an MRI?'], '/blog/when-back-pain-needs-mri'),
    item('Do I need a referral for chiropractic care?', chiropracticReferralGuidance, ['Do I need a referral?', 'Do I need a referral for chiropractic?']),
    item('Do I need a referral for physical therapy?', patientPhysicalTherapyReferralGuidance, ['PT referral requirements', 'Do I need a referral before I call Relief Plus for Medicare PT?', 'Medicare physical therapy referral', 'Do I need a referral for Medicare PT?']),
    item('Can I have chiropractic and physical therapy together?', 'Yes. Chiropractic and physical therapy can work together when each has a clear role in your care. They can also be used independently.', ['Can I do PT and chiropractic?'], '/faq-lafayette'),
    item('What should I wear to my visit?', 'Choose comfortable clothes that let you move easily. For questions about a particular appointment, call 337-565-4200.', ['What should I wear?', 'What do I wear to physical therapy?', 'How should I dress for my first appointment?'], '/new-patients'),
  ] },
  { id: 'insurance', title: 'Insurance & costs', items: [
    item('Which insurance plans do you accept?', 'Insurance benefits and network participation vary by your exact plan, provider and service. Call 337-565-4200 with your insurance card handy. We can check your network, any referral or approval requirements and what you may owe. A carrier name alone does not establish in-network status or guarantee coverage or payment.', ['Do you take insurance?', 'What insurance do you take?']),
    ...['Medicare', 'Blue Cross and Blue Shield', 'UnitedHealthcare', 'VA', 'Verity', 'Healthy Blue'].map(name => name === 'VA' ? item(vaCommunityCareFaq.question, vaCommunityCareFaq.answer, ['Do you accept VA?', 'VA referral', 'Veterans Community Care', 'VA authorization', 'can I use VA benefits for chiropractic'], 'https://www.va.gov/resources/how-to-get-community-care-referrals-and-schedule-appointments/') : item(`Do you accept ${name}?`, `Insurance benefits and network participation vary by your exact plan, provider and service. Call 337-565-4200 with your insurance card handy. We can check your network, any referral or approval requirements and what you may owe. A carrier name alone does not establish in-network status or guarantee coverage or payment.`, name === 'Blue Cross and Blue Shield' ? ['Do you take BCBS?', 'Do you take Blue Cross?'] : [])),
    item('How much does a visit cost?', generalCostAnswer,
      [chiropracticCostQuestion, 'How much is a chiropractic visit without insurance?', 'Cash price for a chiropractor in Lafayette'],
      '/new-patients#costs', { href: '/#first-visit-cost', label: 'See cash prices and insurance examples' }),
    item('Does insurance cover every treatment?', 'Coverage and prior approval vary by service and policy. Call 337-565-4200 to check your benefits and expected cost before treatment.', ['Will my insurance pay for laser therapy?', 'Is PRP covered by insurance?', 'Is shockwave covered?']),
    item('Can I get a good faith estimate?', 'Uninsured or self-pay patients may request a Good Faith Estimate of expected charges. See our Good Faith Estimate page or call the clinic for details.', ['Do you provide a good faith estimate?'], '/good-faith-estimate'),
    item('What does a physical therapy evaluation cost?', 'Call 337-565-4200 for the cost of a physical therapy evaluation. Ask what the evaluation includes and whether treatment that day costs extra. If you’re using insurance, have your card handy so we can check your plan.', ['How much is physical therapy?', 'How much does a PT evaluation cost?', 'What is the cash price for a physical therapy evaluation?', 'PT eval cost', 'How much is the first physical therapy visit?'], '/new-patients#costs'),
    item('What payment methods do you accept?', 'Call 337-565-4200 to check payment options for your visit. If you’re paying out of pocket, ask what the fee includes before scheduling.', ['Can I pay by card?', 'Can I use my HSA?', 'How can I pay my bill?'], '/new-patients#costs'),
    item('How do I get a price for a service that isn’t listed?', 'Call 337-565-4200 and name the service you’re considering. Ask what the price includes, whether there’s a separate evaluation fee and what your insurance may cover.', [], '/new-patients#costs'),
    newYearDeductibleAnswer,
  ] },
  { id: 'local-care', title: 'Finding care near Lafayette and Carencro', items: [
    item('Who offers dry needling in Lafayette without a referral?', noReferralAnswer,
      ['Where can I get dry needling without a referral in Lafayette?', 'Can I get dry needling in Lafayette without a referral?', 'Dry needling in Lafayette without a referral'],
      dryNeedlingPage.path),
    item('Where can I get chiropractic care and physical therapy under one roof?', combinedCareAnswer,
      ['Where can I get chiropractic and PT in Lafayette?', 'Where can I get chiropractic care and physical therapy under one roof in Lafayette?',
        'Chiropractor and physical therapist in the same office', 'Chiropractic and PT under one roof'],
      chiropracticPage.path, { href: physicalTherapyPage.path, label: 'Physical therapy' }),
    item('Who treats sciatica near Carencro?', carencroSciaticaAnswer,
      ['Sciatica treatment near Carencro', 'Sciatica near Carencro', 'Where can I get help for sciatica near Carencro?', 'Do you treat sciatica near Carencro?'],
      sciaticaPage.path, { href: '/chiropractor-carencro-la', label: 'Visiting from Carencro' }),
    item('Which Lafayette clinics offer shockwave therapy?', lafayetteShockwaveAnswer,
      ['Who offers shockwave therapy in Lafayette?', 'Which clinics in Lafayette offer shockwave therapy?', 'Where can I get shockwave therapy in Lafayette?', 'Shock wave therapy in Lafayette'],
      shockwavePage.path),
  ] },
  { id: 'treatments', title: 'Treatments explained', items: [
    ...[
      ['chiropractic care', chiropracticPage], ['physical therapy', physicalTherapyPage],
      ['laser therapy', laserPage], ['dry needling', dryNeedlingPage], ['shockwave therapy', shockwavePage],
      ['PRP therapy', prpPage], ['ozone injection therapy', ozonePage], ['trigger point injections', triggerPointPage],
      ['spinal decompression', decompressionPage], ['regenerative medicine', regenerativePage],
    ].flatMap(([name, page]) => {
      const label = name as string;
      const data = page as typeof laserPage;
      const short = label.replace(/ therapy$| care$/, '');
      return [
        item(`Do you offer ${label}?`, `Yes. Relief Plus offers ${label}. An evaluation determines whether it is appropriate for your condition.`, [`Do you do ${label}?`, `Do you have ${label}?`, `Can I get ${label}?`, `Do you do ${short}?`], data.path),
        item(`What ${label.endsWith('injections') ? 'are' : 'is'} ${label}?`, data === laserPage ? 'Class IV laser therapy uses specific wavelengths of light applied from outside the body to a selected muscle, joint or soft-tissue area. This is also called photobiomodulation.\n\nIt may help selected pain or soft-tissue problems as part of a care plan. Results vary, and it does not replace exercise or rehabilitation when those are needed.' : (data.definitionParagraphs ?? data.overviewParagraphs).join('\n\n'), [label, `Explain ${label}`, `How does ${label} work?`], data.path),
      ];
    }),
    item('What does laser therapy feel like?', 'Patients commonly report little sensation or comfortable warmth. Sensation depends on the settings, treatment area and protocol. Eye protection is required.', ['Does laser therapy hurt?', 'Is laser therapy painful?'], '/faq-lafayette'),
    item('Is laser therapy an injection?', 'No. Class IV laser therapy applies light externally to a selected area. It does not involve an injection.', ['Does laser therapy use needles?'], laserPage.path),
    item('Does laser therapy replace exercise or physical therapy?', 'No. Laser can support a care plan, but it does not replace examination or work on strength, mobility and movement when those are needed.', ['Can I do laser instead of rehab?'], laserPage.path),
    item('What can laser therapy be used for?', 'Class IV laser may be considered as an adjunct for selected back, neck, shoulder, hip, knee, tendon or plantar-fascia problems. The diagnosis and examination determine whether it fits; benefit is not guaranteed.', ['What conditions does laser treat?', 'Can laser help knee pain?'], laserPage.path),
    item('What should I watch for after dry needling?', dryNeedlingAftercareAnswer, ['What is normal after dry needling?', 'Dry needling aftercare', 'Is soreness after dry needling normal?'], dryNeedlingPage.path),
    item('Should I keep doing a PT exercise if it hurts?', exerciseResponseAnswer, ['Physical therapy exercises hurt', 'Should I push through pain?', 'What if my home exercises make pain worse?'], physicalTherapyPage.path),
    item('How do you know whether physical therapy is helping at Relief Plus?', 'At Relief Plus, progress is reassessed against your symptoms, movement and meaningful daily activities, not a promised number of visits. Tell your therapist what has become easier and what is still difficult so the plan can be reconsidered when needed.', ['How do I know PT is helping?', 'How do you measure progress?'], physicalTherapyPage.path),
    item('Does dry needling inject medicine?', 'No. Dry needling uses a thin, solid filament needle without injecting medication.', ['Is dry needling an injection?'], dryNeedlingPage.path),
    item('Are laser and shockwave the same?', 'No. Laser therapy applies light to a selected area. Shockwave uses acoustic waves and is considered for selected persistent tendon or plantar-fascia problems. The examination helps determine which, if either, fits.', ['Laser versus shockwave', 'Difference between laser and shockwave'], '/faq-lafayette'),
    item('Are PRP and ozone the same?', 'No. PRP, ozone and cellular therapies are distinct procedures with different evidence, risks and candidacy requirements.', ['Are all regenerative treatments the same?'], '/faq-lafayette'),
    item('Does Dr. Johnston perform epidural injections?', 'No. Dr. Johnston does not perform epidural injections. When appropriate, he coordinates or refers patients to a qualified medical specialist for that decision and procedure.', ['Do you do epidural injections?', 'Do you give epidural steroid shots?'], '/blog/when-does-an-epidural-steroid-injection-work-for-sciatica'),
    item('What services do you offer?', 'Relief Plus offers chiropractic care, physical therapy and regenerative medicine. Other options include dry needling, laser therapy and shockwave therapy. You can tell us what hurts without choosing a treatment first.', ['What do y’all do?', 'What treatments are available?', 'List of services'], '/services'),
    ...treatmentQuestions.flatMap(questions => questions.slice(0, 1)),
    ...treatmentQuestions.flatMap(questions => questions.slice(1)),
  ] },
  { id: 'walking-leg-pain', title: 'Leg pain that comes on when walking', items: walkingLegPainAnswers },
  { id: 'ankle-instability', title: 'An ankle that keeps giving way', items: ankleInstabilityAnswers },
  { id: 'outer-hip-pain', title: 'Outer hip pain, sleep and stretching', items: outerHipPainAnswers },
  { id: 'conditions', title: 'Conditions & how care is selected', items: [
    ...[
      ['back pain', backPainPage], ['neck pain', neckPainPage], ['sciatica', sciaticaPage],
      ['herniated discs', herniatedDiscPage], ['pinched nerves', pinchedNervePage],
      ...phaseFiveConditionPages.map(p => [p.breadcrumbLabel.replace(/ Care$/i, '').toLowerCase(), p]),
      ...phaseSixConditionPages.map(p => [p.breadcrumbLabel.replace(/ Care$/i, '').toLowerCase(), p]),
      ['sports injuries', sportsInjuriesPage],
    ].flatMap(([name, page]) => {
      const data = page as typeof sciaticaPage;
      const names: Record<string, string> = { '/tmj-treatment-lafayette': 'TMJ pain', '/hip-bursitis-lafayette': 'hip bursitis', '/achilles-tendinopathy-lafayette': 'Achilles tendinopathy', '/si-joint-pain-lafayette': 'SI joint pain', '/headache-treatment-lafayette': 'headaches', '/plantar-fasciitis-lafayette': 'plantar fasciitis', '/tendonitis-treatment-lafayette': 'tendonitis' };
      const label = names[data.path] ?? name as string;
      const approved = approvedTreatmentForPath(data.path);
      return [
        item(`Do you treat ${label}?`, `Yes. Relief Plus evaluates and treats ${label} when the examination supports care here. We assess the cause and determine whether treatment or further medical evaluation should come first.`, [`Can you help with ${label}?`, `Do you see patients with ${label}?`], data.path),
        data.path === sciaticaPage.path
          ? item(sciaticaTreatmentQuestion, sciaticaTreatmentAnswer, ["What treatments do you use for sciatica?", "What can you do for sciatica?", ...sciaticaTreatmentAliases], sciaticaTreatmentSource)
          : approved
            ? item(approved.question, approved.paragraphs.join("\n\n"), approvedTreatmentAliases(approved, label), approvedTreatmentHref(approved))
            : item(`How do you treat ${label}?`, data.approachDescription.replace(/\.\s+(?=[A-Z])/g, '.\n\n'), [`What treatments do you use for ${label}?`, `What can you do for ${label}?`], data.path),
      ];
    }),
    item('What is sciatica?', sciaticaPage.overviewParagraphs[0], ['What does sciatica mean?'], sciaticaPage.path),
    item('Can sciatica cause tingling or numbness?', 'Yes. Sciatica can include tingling, numbness, burning pain or weakness extending into a leg or foot. An examination helps identify the cause and check nerve function.', ['Sciatica symptoms', 'Can sciatica cause leg pain?'], sciaticaPage.path),
    item('When are back pain or sciatica symptoms an emergency?', 'Seek emergency care for new bladder or bowel control problems, numbness around the groin or saddle area, or severe or worsening weakness or numbness in both legs. These can signal a serious spinal problem.', ['Sciatica red flags', 'Back pain and bladder problems'], sciaticaPage.path),
    item('Can you guarantee pain relief?', 'No. Results vary by condition and patient. Care is based on the examination, your goals and reassessment of your response.', ['Will treatment definitely work?', 'Is treatment guaranteed?'], '/our-approach'),
    item(sciaticaDrivingFaq.question, sciaticaDrivingFaq.answer, ['sciatica while driving', 'leg numbness driving', 'can I drive with leg numbness', 'sciatica makes it hard to use the pedals'], sciaticaRoadTripPath),
    ...neckImagingAskAnswers.map(({ question, answer, aliases, href }) => item(question, answer, aliases, href)),
    item('What is a disc injury?',
      'A disc injury affects one of the cushions between the bones of your spine. You may feel pain in your neck or lower back. If a nearby nerve is irritated, pain, tingling or numbness can travel down an arm or leg.\n\nA bulge or herniation on a scan doesn’t always cause symptoms. An exam can help tell whether the disc is part of the problem.',
      ['disc', 'disc injury', 'disc injuries', 'injured disc', 'disc damage', 'disc problem', 'disc problems', 'disc pain',
        'spinal disc injury', 'disc injury symptoms', 'what does a disc injury feel like', 'what are the signs of a disc injury',
        'bulging disc', 'disc bulge', 'disc protrusion', 'herniated disc symptoms'],
      herniatedDiscPage.path),
    item('How do you treat a disc injury?',
      'At Relief Plus, we ask where you feel pain, check your movement, strength and sensation, and review any scans you already have. This helps us decide whether care here or further medical evaluation makes sense.\n\nFor a disc injury, care may include exercises tailored to your symptoms and a gradual return to activities like sitting, lifting or reaching.',
      ['disc injury treatment', 'do you treat disc injuries', 'can you help with a disc injury', 'what helps a disc injury',
        'how is a disc injury treated', 'treatment for an injured disc', 'bulging disc treatment', 'treatment for a disc bulge'],
      herniatedDiscPage.path),
    item('What is a herniated disc?',
      'A disc cushions the bones in your spine. When some of its soft center pushes through a tear in the tougher covering, it’s called a herniated disc.\n\nSome people feel no pain. If the disc irritates a nerve, you may feel pain, numbness or tingling in an arm or leg.',
      ['herniated disc', 'herniated discs', 'disc herniation', 'slipped disc', 'ruptured disc', 'what is a slipped disc'],
      herniatedDiscPage.path),
    item('What conditions do you treat?', 'We evaluate back and neck pain, sciatica, headaches, shoulder, hip and knee pain, and injuries from sports, work or car accidents. Our team can help determine whether care here or a referral is appropriate.', ['What can you help with?', 'What kinds of injuries do you see?', 'Conditions you treat'], '/conditions-we-treat'),
  ] },
  { id: 'team', title: 'Your care team', items: [
    item('Who is the chiropractor at Relief Plus?', 'Dr. Shawn D. Johnston, D.C., provides chiropractic care and assesses muscle, joint and movement concerns.', ['Who does the adjustments?', 'Who is Dr. Johnston?'], '/dr-shawn-johnston-dc'),
    item('Who is your physical therapist?', 'Jeanne Saucier, PT, provides physical therapy focused on movement, strength and daily function.', ['Who does physical therapy?', 'Who is Jeanne Saucier?'], '/jeanne-saucier-pt'),
    item('What is Dr. Reed’s role?', 'Dr. Ashton Reed, M.D., provides medical oversight and clinical decision-making for the regenerative medicine program. He does not necessarily see every patient or perform every procedure.', ['Who is Dr. Reed?', 'Does Dr. Reed perform every procedure?'], '/dr-ashton-reed-md'),
    item('Will I see all three providers?', 'Not necessarily. Which providers are involved depends on your condition and care plan.', ['Does everyone see all providers?'], '/faq-lafayette'),
  ] },
];
