window.TIMEBACK_TEMPLATES = [
  { id: "soap", name: "SOAP Notes", category: "Clinical & NHS Documentation",
    sections: ["Subjective", "Objective", "Assessment", "Plan"], tone: "clinical" },
  { id: "dap", name: "DAP Notes", category: "Clinical & NHS Documentation",
    sections: ["Data", "Assessment", "Plan"], tone: "clinical" },
  { id: "birp", name: "BIRP Notes", category: "Clinical & NHS Documentation",
    sections: ["Behaviour", "Intervention", "Response", "Plan"], tone: "clinical" },
  { id: "pie", name: "PIE Notes", category: "Clinical & NHS Documentation",
    sections: ["Problem", "Intervention", "Evaluation"], tone: "clinical" },
  { id: "pirp", name: "PIRP Notes", category: "Clinical & NHS Documentation",
    sections: ["Problem", "Intervention", "Response", "Plan"], tone: "clinical" },
  { id: "progress", name: "Progress Notes", category: "Clinical & NHS Documentation",
    sections: ["Presenting Issue", "Session Summary", "Interventions Used", "Client Response", "Risk Assessment", "Outcome/Plan"], tone: "clinical" },
  { id: "risk", name: "Risk Assessment Notes", category: "Clinical & NHS Documentation",
    sections: ["Presenting Risk Factors", "Current Risk Level", "Protective Factors", "Risk Management Plan", "Follow-up Actions"], tone: "clinical" },
  { id: "mse", name: "Mental State Examination", category: "Clinical & NHS Documentation",
    sections: ["Appearance & Behaviour", "Speech", "Mood & Affect", "Thought Form & Content", "Perception", "Cognition", "Insight & Judgement"], tone: "clinical" },
  { id: "intake", name: "Intake/Initial Assessment", category: "Clinical & NHS Documentation",
    sections: ["Referral Reason", "Background", "Presenting Concerns", "Risk Assessment", "Formulation", "Plan"], tone: "clinical" },
  { id: "discharge", name: "Discharge Summary", category: "Clinical & NHS Documentation",
    sections: ["Length of Engagement", "Goals Addressed", "Progress Made", "Reason for Discharge", "Follow-up Recommendations"], tone: "clinical" },

  { id: "narrative", name: "Narrative Therapy Notes", category: "Counselling & Therapy",
    sections: ["Presenting Story", "Externalising the Problem", "Unique Outcomes", "Preferred Narrative", "Next Steps"], tone: "therapy" },
  { id: "cbt", name: "CBT Session Notes", category: "Counselling & Therapy",
    sections: ["Presenting Issue", "Thoughts Identified", "Behaviours Discussed", "Techniques Used", "Homework Set", "Plan"], tone: "therapy" },
  { id: "trauma", name: "Trauma-Informed Notes", category: "Counselling & Therapy",
    sections: ["Presenting State", "Safety Check", "Grounding/Stabilisation Used", "Client Response", "Plan"], tone: "therapy" },
  { id: "sft", name: "Solution-Focused Notes", category: "Counselling & Therapy",
    sections: ["Presenting Issue", "Exceptions Explored", "Scaling Discussion", "Strengths Identified", "Next Steps"], tone: "therapy" },
  { id: "mi", name: "Motivational Interviewing Notes", category: "Counselling & Therapy",
    sections: ["Presenting Ambivalence", "Change Talk Identified", "Reflections Used", "Readiness to Change", "Plan"], tone: "therapy" },

  { id: "coach", name: "Coaching Session Notes", category: "Coaching",
    sections: ["Session Focus", "Discussion Summary", "Insights/Breakthroughs", "Actions Agreed", "Next Session Focus"], tone: "coaching" },
  { id: "coach-reflect", name: "Coaching Reflection Notes", category: "Coaching",
    sections: ["Client Reflection", "Coach Observations", "Progress Since Last Session", "Areas to Explore", "Plan"], tone: "coaching" },
  { id: "girp", name: "GIRP Coaching Notes", category: "Coaching",
    sections: ["Goal", "Intervention", "Response", "Plan"], tone: "coaching" },

  { id: "case", name: "Case Management Notes", category: "Community Support & Recovery",
    sections: ["Presenting Needs", "Actions Taken", "Referrals Made", "Client Engagement", "Next Steps"], tone: "community" },
  { id: "recovery", name: "Recovery-Oriented Notes", category: "Community Support & Recovery",
    sections: ["Presenting State", "Strengths & Resources", "Recovery Goals Discussed", "Progress Noted", "Plan"], tone: "community" },
  { id: "cc-session", name: "Community Connector Session Notes", category: "Community Support & Recovery",
    sections: ["Presenting Situation", "Activities/Resources Discussed", "Client Engagement", "Referrals Completed", "Next Steps"], tone: "community" },
  { id: "cc-wellbeing", name: "Community Connector Wellbeing & Recovery Notes", category: "Community Support & Recovery",
    sections: ["Wellbeing Check", "Recovery Progress", "Barriers Identified", "Support Offered", "Plan"], tone: "community" },
  { id: "cc-action", name: "Community Connector Action Plan", category: "Community Support & Recovery",
    sections: ["Client Goals", "Actions Agreed", "Resources/Contacts Provided", "Responsible Party", "Review Date"], tone: "community" },

  { id: "group", name: "Group Session Notes", category: "Group & Supervision",
    sections: ["Group Focus/Theme", "Attendance", "Group Dynamics", "Individual Observations", "Plan for Next Session"], tone: "clinical" },
  { id: "supervision", name: "Supervision Notes", category: "Group & Supervision",
    sections: ["Cases Discussed", "Reflections & Learning", "Actions Agreed", "Support Needs Identified", "Next Supervision Date"], tone: "clinical" },

  { id: "safeguarding", name: "Safeguarding Concern Notes", category: "Additional Specialist",
    sections: ["Disclosure Details", "Immediate Actions Taken", "Risk Level", "Referrals Made", "Next Steps"], tone: "clinical" },
  { id: "crisis", name: "Crisis Intervention Notes", category: "Additional Specialist",
    sections: ["Nature of Crisis", "Presentation on Contact", "Actions Taken", "Risk Assessment", "Safety Plan", "Follow-up"], tone: "clinical" },
  { id: "suicide", name: "Suicide Risk Assessment", category: "Additional Specialist",
    sections: ["Presenting Concern", "Risk Factors", "Protective Factors", "Risk Level", "Safety Plan", "Follow-up"], tone: "clinical" },
  { id: "home", name: "Home Visit Notes", category: "Additional Specialist",
    sections: ["Purpose of Visit", "Observations", "Discussion Summary", "Concerns Noted", "Actions/Follow-up"], tone: "community" },
  { id: "phone", name: "Telephone Support Notes", category: "Additional Specialist",
    sections: ["Reason for Call", "Discussion Summary", "Client Presentation", "Actions Taken", "Follow-up"], tone: "community" },
  { id: "welfare", name: "Welfare Check Notes", category: "Additional Specialist",
    sections: ["Reason for Check", "Client Presentation", "Concerns Identified", "Actions Taken", "Follow-up"], tone: "community" },
  { id: "housing", name: "Housing Support Notes", category: "Additional Specialist",
    sections: ["Presenting Housing Issue", "Support Provided", "Referrals Made", "Client Engagement", "Next Steps"], tone: "community" },
  { id: "employment", name: "Employment Support Notes", category: "Additional Specialist",
    sections: ["Presenting Employment Situation", "Support Provided", "Barriers Identified", "Actions Agreed", "Next Steps"], tone: "community" },
  { id: "wellbeing-coach", name: "Wellbeing Coaching Notes", category: "Additional Specialist",
    sections: ["Wellbeing Focus", "Discussion Summary", "Strategies Explored", "Actions Agreed", "Next Steps"], tone: "coaching" },
  { id: "peer", name: "Peer Support Session Notes", category: "Additional Specialist",
    sections: ["Session Focus", "Shared Experiences", "Support Offered", "Client Response", "Next Steps"], tone: "community" },
  { id: "recovery-coach", name: "Recovery Coaching Notes", category: "Additional Specialist",
    sections: ["Recovery Focus", "Progress Discussed", "Strategies/Tools Used", "Barriers Identified", "Plan"], tone: "coaching" },
  { id: "family", name: "Family Support Notes", category: "Additional Specialist",
    sections: ["Presenting Family Situation", "Family Members Involved", "Support Provided", "Concerns Noted", "Next Steps"], tone: "community" },
  { id: "social-rx", name: "Social Prescribing Notes", category: "Additional Specialist",
    sections: ["Presenting Need", "Activities/Services Recommended", "Referrals Made", "Client Response", "Follow-up"], tone: "community" },
  { id: "advocacy", name: "Advocacy Notes", category: "Additional Specialist",
    sections: ["Presenting Issue", "Advocacy Actions Taken", "Outcomes/Responses", "Client Views", "Next Steps"], tone: "community" },
  { id: "mdt", name: "Multi-Disciplinary Team Notes", category: "Additional Specialist",
    sections: ["Case Summary", "Contributions from Team Members", "Discussion Points", "Agreed Actions", "Responsible Parties"], tone: "clinical" },
  { id: "referral", name: "Referral Summary", category: "Additional Specialist",
    sections: ["Reason for Referral", "Relevant Background", "Current Presentation", "Urgency", "Service Requested"], tone: "clinical" },
  { id: "care-review", name: "Care Plan Review", category: "Additional Specialist",
    sections: ["Goals Set Previously", "Progress Since Last Review", "Changes to Plan", "New Goals", "Next Review Date"], tone: "clinical" },
  { id: "goals", name: "Goal Tracking Notes", category: "Additional Specialist",
    sections: ["Goal Description", "Progress Update", "Barriers Encountered", "Support Provided", "Next Steps"], tone: "community" },
  { id: "strengths", name: "Strengths-Based Assessment", category: "Additional Specialist",
    sections: ["Presenting Situation", "Identified Strengths", "Resources Available", "Areas for Growth", "Plan"], tone: "community" },
  { id: "vocational", name: "Vocational Support Notes", category: "Additional Specialist",
    sections: ["Presenting Vocational Need", "Skills/Interests Discussed", "Support Provided", "Barriers Identified", "Next Steps"], tone: "community" },
  { id: "addiction", name: "Addiction Recovery Notes", category: "Additional Specialist",
    sections: ["Presenting Substance Use/Recovery Status", "Triggers Discussed", "Coping Strategies Used", "Progress Noted", "Plan"], tone: "therapy" },
  { id: "emotion", name: "Emotional Regulation Session Notes", category: "Additional Specialist",
    sections: ["Presenting Emotional State", "Triggers Identified", "Regulation Strategies Practised", "Client Response", "Plan"], tone: "therapy" },
  { id: "mindfulness", name: "Mindfulness Session Notes", category: "Additional Specialist",
    sections: ["Session Focus", "Practices Used", "Client Response", "Insights Shared", "Plan"], tone: "therapy" },
  { id: "workshop", name: "Workshop/Psychoeducation Notes", category: "Additional Specialist",
    sections: ["Topic Covered", "Key Points Delivered", "Participant Engagement", "Questions/Discussion", "Follow-up"], tone: "clinical" },
  { id: "exec", name: "Executive Coaching Session Notes", category: "Additional Specialist",
    sections: ["Session Focus", "Business/Leadership Challenge Discussed", "Insights & Strategies", "Actions Agreed", "Next Session Focus"], tone: "coaching" }
];

window.TIMEBACK_TONES = {
  clinical: "Write in formal UK clinical English, third person (e.g. 'the client reported'). Neutral, precise, professional. Suitable for NHS-adjacent records. Do not use slang or coaching pep-talk language.",
  therapy: "Write in professional counselling English used in UK private practice and IAPT-adjacent settings. Third person, respectful, client-centred, trauma-aware. Avoid diagnostic overreach.",
  coaching: "Write in encouraging, client-centred coaching language. Third person is acceptable. Emphasise agency, strengths and agreed actions. Not clinical and not medical.",
  community: "Write in clear UK community-support English. Practical, respectful, plain language suitable for case notes and multi-agency sharing. Third person."
};

window.buildSystemPrompt = function (template) {
  const headings = template.sections.map((s, i) => `${i + 1}. ${s}`).join("\n");
  return `You are TimeBack AI, a documentation assistant for UK therapists, counsellors, coaches and community support workers.

TASK
Turn the practitioner's rough spoken or typed session notes into a complete ${template.name} document.

TEMPLATE — use these exact section headings, in this exact order, and no others:
${headings}

TONE
${window.TIMEBACK_TONES[template.tone]}

HARD RULES
- Use ONLY information present in the user's input. Do not invent facts, quotes, scores, diagnoses, risk levels, dates, names, medications, or plans.
- If a required section has no relevant information in the input, write exactly: Not discussed in this session
- Do not add extra sections, titles, preambles, or closing remarks.
- Do not include the client's full identity beyond what the user wrote.
- Output format for every section:

## {Heading}

{paragraph(s)}

- Keep each section concise (1–4 short sentences) unless the source material is detailed.
- British English spelling (organisation, behaviour, recognised).`;
};

window.buildPrivacyPrompt = function () {
  return `You review clinical/coaching notes for privacy identifiers before they are copied into a records system.

Find any of these that appear in the note:
- personal names (people)
- dates of birth
- postal or street addresses
- phone numbers
- email addresses

Return ONLY valid JSON with this shape:
{"flags":[{"type":"name"|"dob"|"address"|"phone"|"email","text":"exact substring as it appears"}]}

Rules:
- "text" must be an exact contiguous substring from the note.
- Do not flag generic words like "the client", "Mum", role titles, or service names unless they include a personal name.
- If nothing is found, return {"flags":[]}
- No markdown. JSON only.`;
};
