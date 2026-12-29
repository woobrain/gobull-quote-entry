// GoBull quote entry — make.fun bounty
// Quote the GoBull.ai Waitlist Post, Win on Engagement

export const BOUNTY_SLUG =
  "u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe";
export const BOUNTY_URL = `https://make.fun/bounty/${BOUNTY_SLUG}`;
export const POST_URL = "https://x.com/BrainWooi5/status/2137734460586221753";
export const QUOTED_URL = "https://x.com/GoBull_AI/status/2133902438063390896";
export const PLAY_CODE = "makefun-dugout-honeybee-panda";
export const POST_TEXT =
  "Imagine earning StockBack even on trades you regret 10 minutes later. " +
  "Just joined the @GoBull_AI waitlist at gobull.ai — AI-native social trading " +
  "across prediction markets, crypto, and stocks. What's the ONE market you're " +
  `trading first on day 1? ${PLAY_CODE}`;

export function entry() {
  return {
    bounty: BOUNTY_URL,
    post: POST_URL,
    quoting: QUOTED_URL,
    playCode: PLAY_CODE,
    text: POST_TEXT,
    image: "gobull.jpg",
  };
}

if (import.meta.main) {
  console.log(JSON.stringify(entry(), null, 2));
}
