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
];

export function suggestedReply(scenario: typeof scenarios[number]) {
  return scenario.options.find(option => option.recommended)!.reply;
}
