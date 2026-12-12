// The transcript and ratings match the synthetic workspace sample in backend/app/sample_call.py.
// Alternative replies are written practice branches, never attributed to the original call.
export const transcript = [
  ["00:02", "Rep", "What brought you to look at improving onboarding now?"],
  ["00:12", "Buyer", "Our onboarding takes six weeks, and customers are frustrated."],
  ["00:24", "Rep", "What happens if this stays the same for another quarter?"],
  ["00:34", "Buyer", "We lose about ten hours per customer, and my team is burning out."],
  ["00:51", "Buyer", "The price is more than I expected."],
  ["01:03", "Rep", "We can be flexible on rollout and pricing."],
  ["01:16", "Buyer", "My partner needs to approve the investment."],
  ["01:28", "Rep", "I'll send you the details and we can reconnect."],
];

export const scenarios = [
  {
    id: "price", label: "Price objection", line: 4, skill: "Resistance management", score: 30,
    rationale: [
      ["Acknowledges room to discuss the offer", 30, 30],
      ["Checks what the buyer expected", 0, 40],
      ["Explores the gap before changing terms", 0, 30],
    ] as const,
    principle: "Price anchoring",
    takeaway: "A buyer may be comparing two different scopes of work. Establish their reference point before you negotiate.",
    subject: "Comparing onboarding options",
    followUp: "You mentioned that the price was higher than expected. What were you comparing it with? I can put the differences in scope side by side so you and your partner can see what each option covers.",
    title: "A price concern isn't a request for a discount.",
    note: "The rep offers flexibility before finding out whether the buyer is comparing budgets, other offers or the value of the work.",
    check: "Did the rep clarify the concern before changing the offer?",
    options: [
      { reply: "If we spread it over six months, would that help?",
        buyer: "Maybe, but the total is still higher than I thought.",
        feedback: "A payment plan addresses cash flow. You haven't heard that cash flow is the problem." },
      { reply: "What were you comparing that price with?",
        buyer: "A quote from another firm. I don't know if theirs includes training.",
        feedback: "Now you can compare the two scopes together before discussing a concession.", recommended: true },
      { reply: "Would it help to revisit how many hours you could save?",
        buyer: "I understand the savings. I just thought this would cost less.",
        feedback: "The buyer already sees the problem. Ask about the expectation behind the price comparison first." },
    ],
  },
  {
    id: "approval", label: "Partner approval", line: 6, skill: "Decision clarity", score: 35,
    rationale: [
      ["Identifies the other decision maker", 25, 25],
      ["Offers information without confirming what matters", 10, 35],
      ["Agrees on a dated next step", 0, 40],
    ] as const,
    principle: "Shared decisions",
    takeaway: "Make it easy for the buyer to involve a partner. Ask what the partner needs instead of treating them as an obstacle.",
    subject: "What would help your partner decide?",
    followUp: "You said your partner will be involved in the decision. What would they need to see to evaluate the onboarding change? If useful, we could review those questions together this week.",
    title: "A follow-up email isn't a decision plan.",
    note: "The rep learns who else has a say, but leaves without asking what that person needs or when they'll decide.",
    check: "Did the buyer name an approval criterion and agree to a next step?",
    options: [
      { reply: "What will your partner want to see before deciding?",
        buyer: "How much time our team needs for setup. Could we review that on Thursday?",
        feedback: "You surfaced a decision criterion. Confirm Thursday and bring a realistic implementation plan.", recommended: true },
      { reply: "Can I send the full proposal for you to forward?",
        buyer: "Sure. I'll pass it along when I get a chance.",
        feedback: "You have permission to send something, but no idea which details will help the partner decide." },
      { reply: "Should I put a follow-up on our calendars for Friday?",
        buyer: "I'm not sure we'll have talked by then.",
        feedback: "A date alone won't resolve the dependency. Find out what the partner needs to review first." },
    ],
  },
  {
    id: "discovery", label: "Discovery", line: 1, skill: "Consequence awareness", score: 80,
    rationale: [
      ["Asks about the cost of waiting", 40, 40],
      ["Buyer describes lost time and team impact", 40, 40],
      ["Checks how the estimate was measured", 0, 20],
    ] as const,
    principle: "Cost of inaction",
    takeaway: "Let the buyer describe the consequences of waiting. A cost they can explain is more useful than urgency invented by a seller.",
    subject: "Where onboarding time goes",
    followUp: "You mentioned losing about ten hours per customer during onboarding. How did your team arrive at that estimate? It would help us identify which step to look at first.",
    title: "Give the buyer room to explain the cost.",
    note: "The rep asks about the impact of waiting. The buyer names both the time lost and the toll on the team. That's worth repeating.",
    check: "Did the buyer describe the impact in their own words?",
    options: [
      { reply: "Would a two-week onboarding process solve this?",
        buyer: "It would help, but I'm not sure two weeks is realistic.",
        feedback: "You set a target before learning where the delay hurts. Let the buyer define the impact first." },
      { reply: "Would you like a walkthrough of our onboarding tools?",
        buyer: "Maybe. I'd need to get the team together.",
        feedback: "A walkthrough moves to a solution before the buyer has explained why the delay matters." },
      { reply: "What happens if this stays the same for another quarter?",
        buyer: transcript[3][2],
        feedback: "The buyer quantified the loss. Ask how they measured those ten hours before building a business case.", recommended: true },
    ],
  },
] as const;

export function suggestedReply(scenario: typeof scenarios[number]) {
  return scenario.options.find(option => "recommended" in option)!.reply;
}

export type Scene = typeof scenarios[number];

const practice = {
  price: {
    context: /\b(compar\w*|expect\w*|budget\w*|anticipated|benchmark|quotes?|price range|reference|in mind|higher|based on|surpris\w*)\b/i,
    goal: "Explore the expectation behind the price",
    avoid: /\b(discount\w*|cheaper|lower (the |our )?price|payment plan|installments?|spread it|flexible|off today)\b|\d+\s*%/i,
    trap: "Offering terms early can turn a question about scope into a negotiation.",
    pause: "I still need to know why the total is so different from what I had in mind.",
    follow: /\b(train\w*|scope|includ\w*|support|cover\w*|exclud\w*|service\w*|difference\w*|package\w*)\b/i,
    followGoal: "Clarify what's included in the other quote",
    example: "Which parts of training and support does their quote include?",
    detail: "Their quote only covers setup. We'd have to train the team ourselves.",
    next: "Compare the total cost of setup and training, using figures the buyer can verify.",
  },
  approval: {
    context: /\b(partner|they|their|approv\w*|decision|sign.?off|involved)\b.*\b(need\w*|want\w*|care\w*|concern\w*|see|review|ask|prioriti\w*|consider\w*|evaluat\w*|weigh\w*)\b|\b(important|matter\w*|reassur\w*|criteria|concerns?|help|information|convince)\b/i,
    goal: "Ask what the approver needs to decide",
    avoid: /\b(without (them|your partner)|go around|just sign|sign today|bypass|decide now|send the proposal)\b/i,
    trap: "Bypassing the partner or sending a generic proposal leaves their criteria unknown.",
    pause: "I don't want to commit until my partner has seen what's involved.",
    follow: /\b(thursday|time|when|meet|morning|afternoon|calendar|schedule|available|join|review together)\b/i,
    followGoal: "Agree on a specific review time together",
    example: "What time on Thursday would work for both of you to review the setup plan?",
    detail: "Thursday at two works for both of us. Please bring a setup timeline.",
    next: "Confirm the time zone and send an agenda with the expected setup effort.",
  },
  discovery: {
    context: /\b(affect\w*|impact\w*|cost\w*|consequenc\w*|happen\w*|los\w*|mean\w*|delay\w*|wait\w*|same|unchanged|nothing|frustrat\w*|take\w* away|deal with)\b/i,
    goal: "Ask how the delay affects the buyer",
    avoid: /\b(our product|we can|we could|our solution|demo|walkthrough|two.week|i can fix)\b/i,
    trap: "A solution pitch can crowd out the buyer's explanation of the problem.",
    pause: "I'd like to understand why the current process is taking so long first.",
    follow: /\b(measur\w*|estimat\w*|calculat\w*|arrive|track\w*|figure|number|breakdown|come up|come from|based on|account for)\b/i,
    followGoal: "Check the basis of the ten-hour estimate",
    example: "How did you measure those ten hours per customer?",
    detail: "We compared time sheets for the last five launches. Most of the extra work was reentering data.",
    next: "Confirm the baseline with the team before attaching a dollar value to those hours.",
  },
};

export function reviewReply(scene: Scene, input: string, follow = false) {
  const rule = practice[scene.id];
  const reply = input.trim().replace(/\s+/g, " ");
  const question = /\?|\b(tell me|walk me through|help me understand)\b/i.test(reply) ||
    /^(what|when|who|why|where|how|which|can|could|would|is|do)\b/i.test(reply);
  const topic = reply.match(follow ? rule.follow : rule.context);
  const trap = reply.match(rule.avoid);
  const pressure = reply.match(/\b(must|now or never|obviously|last chance|have to buy|only today)\b/i);
  const checks = [
    { label: "One focused question", met: question && (reply.match(/\?/g)?.length ?? 0) <= 1 && reply.split(" ").length <= 35 },
    { label: follow ? rule.followGoal : rule.goal, met: Boolean(topic && question) },
    { label: "No pressure or premature offer detected", met: !trap && !pressure },
  ];
  const recommended = checks.every(check => check.met);
  const feedback = pressure ? "The phrase “" + pressure[0] + "” can sound like pressure. Leave room for a real choice."
    : trap ? "Consider “" + trap[0] + "”. " + rule.trap
    : !checks[0].met ? "Try one short question. Give the buyer room to explain before adding another point."
    : !topic ? "I couldn't match the question to this concern. " + checks[1].label + "."
    : follow ? rule.next : scene.takeaway;
  return {
    reply, checks, recommended, feedback,
    buyer: recommended ? (follow ? rule.detail : scene.options.find(o => "recommended" in o)!.buyer)
      : follow ? "I'm not sure that addresses my question. Can we stay with that for a moment?" : rule.pause,
    example: follow ? rule.example : suggestedReply(scene),
  };
}
