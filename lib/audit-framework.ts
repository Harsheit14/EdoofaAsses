export type AuditCategory = { name: string; description: string; whyItMatters: string; criteria: string[]; weight: number; maximum: number };
export const AUDIT_CATEGORIES: AuditCategory[] = [
  { name:"Professionalism", description:"Respectful, polished counselor communication.", whyItMatters:"Professional conduct protects Edoofa's credibility.", criteria:["Greeting","Respect","Professional wording","Closing"], weight:10, maximum:10 },
  { name:"Empathy", description:"Acknowledges needs, concerns, and sensitive situations.", whyItMatters:"Prospects disengage when they feel unheard.", criteria:["Acknowledges concerns","Sensitive situations","Active listening"], weight:8, maximum:10 },
  { name:"Question Resolution", description:"Resolves material student and parent questions.", whyItMatters:"Unanswered objections stall enrollment.", criteria:["Questions answered","Questions ignored","Repeated questions"], weight:10, maximum:10 },
  { name:"Communication Clarity", description:"Clear, short and unambiguous guidance.", whyItMatters:"Clarity speeds confident decisions.", criteria:["Short messages","Easy to understand","No ambiguity"], weight:6, maximum:10 },
  { name:"Trust Building", description:"Uses transparent, credible information.", whyItMatters:"Trust is essential for high-consideration decisions.", criteria:["Transparency","Evidence","Credibility"], weight:8, maximum:10 },
  { name:"Fee Transparency", description:"Explains fees, dates and payment conditions.", whyItMatters:"Surprise cost risk damages confidence.", criteria:["Fees explained","Deadlines explained","Payment clarity"], weight:9, maximum:10 },
  { name:"Promise Consistency", description:"Keeps commitments consistent and supportable.", whyItMatters:"Contradictions create legal and reputational risk.", criteria:["Contradictions","Broken promises","Changing commitments"], weight:10, maximum:10 },
  { name:"Tone Consistency", description:"Keeps a supportive and measured tone.", whyItMatters:"Tone affects prospect safety and conversion.", criteria:["Friendly","Aggressive","Pushy","Supportive"], weight:6, maximum:10 },
  { name:"Sales Pressure", description:"Avoids artificial urgency and coercion.", whyItMatters:"Pressure damages long-term trust.", criteria:["Artificial urgency","Repeated reminders","Pressure language"], weight:8, maximum:10 },
  { name:"Information Accuracy", description:"Uses supportable program and scholarship claims.", whyItMatters:"Misleading claims harm students and Edoofa.", criteria:["Claims","Government references","Scholarship explanations"], weight:10, maximum:10 },
  { name:"Parent Engagement", description:"Appropriately includes parents and family.", whyItMatters:"Families often influence education decisions.", criteria:["Parent involvement","Family participation"], weight:4, maximum:10 },
  { name:"Follow-up Quality", description:"Uses relevant, accountable follow-up.", whyItMatters:"Good follow-through protects lead investment.", criteria:["Timely follow-ups","Relevant follow-ups"], weight:5, maximum:10 },
  { name:"Conversation Closure", description:"Leaves an agreed, natural next step.", whyItMatters:"Clear closure prevents abandonment.", criteria:["Natural closure","Clear next steps"], weight:4, maximum:10 },
  { name:"Escalation Handling", description:"Escalates sensitive financial or emotional discussions.", whyItMatters:"Complex objections need the right owner.", criteria:["Financial objections","Emotional objections","Sensitive discussions"], weight:8, maximum:10 }
];
export const CATEGORY_NAMES = AUDIT_CATEGORIES.map(c => c.name);
