/**
 * Where the community and support links point. Plain links only: nothing here is fetched at
 * runtime (no star counts, no avatars), so the app stays local-first.
 */
export const COMMUNITY_LINKS = {
  follow: 'https://github.com/StrangerLooter',
  star: 'https://github.com/StrangerLooter/Resume-Matcher',
  contributors: 'https://github.com/StrangerLooter/Resume-Matcher/graphs/contributors',
} as const;

export type CommunityLinkId = keyof typeof COMMUNITY_LINKS;
