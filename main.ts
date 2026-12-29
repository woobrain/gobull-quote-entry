export const bounty = "u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe";
export const post = "https://x.com/BrainWooi5/status/2137734460586221753";
export const quoting = "https://x.com/GoBull_AI/status/2133902438063390896";
export const playCode = "makefun-dugout-honeybee-panda";

export const postText = `Earn StockBack by joining the @GoBull_AI waitlist at gobull.ai. GoBull brings AI-native social trading across prediction markets, crypto, and stocks. What's the ONE market you're trading first on day 1?\n\nPlay code: ${playCode}`;

export type Entry = {
  bounty: string;
  post: string;
  quoting: string;
  playCode: string;
  postText: string;
  image: string;
};

export function entry(): Entry {
  return {
    bounty,
    post,
    quoting,
    playCode,
    postText,
    image: "gobull.jpg",
  };
}

declare const require: { main?: unknown } | undefined;
declare const module: unknown;

if (typeof require !== "undefined" && require.main === module) {
  console.log(JSON.stringify(entry(), null, 2));
}
