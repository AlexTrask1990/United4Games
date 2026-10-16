export interface SocialLink {
  id: string;
  label: string;
  href?: string;
}

export const linkedInUrl = "https://www.linkedin.com/company/united4gamesu4d/";

const readSocialUrl = (environmentKey: string): string | undefined => {
  const value = process.env[environmentKey]?.trim();

  return value || undefined;
};

export const socialLinks: SocialLink[] = [
  {
    id: "twitter",
    label: "Twitter/X",
    href:
      readSocialUrl("NEXT_PUBLIC_SOCIAL_TWITTER_URL") ??
      "https://x.com/United4games",
  },
  {
    id: "facebook",
    label: "Facebook",
    href:
      readSocialUrl("NEXT_PUBLIC_SOCIAL_FACEBOOK_URL") ??
      "https://www.facebook.com/profile.php?id=61592909943081",
  },
  {
    id: "instagram",
    label: "Instagram",
    href:
      readSocialUrl("NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL") ??
      "https://www.instagram.com/hook.wars/",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: readSocialUrl("NEXT_PUBLIC_SOCIAL_LINKEDIN_URL") ?? linkedInUrl,
  },
  {
    id: "discord",
    label: "Discord",
    href:
      readSocialUrl("NEXT_PUBLIC_SOCIAL_DISCORD_URL") ??
      "https://discord.gg/wr6xQR4vGd",
  },
];

export const supportEmail = "support@united4games.com";
