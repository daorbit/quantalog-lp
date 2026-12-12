import { IconGift, IconLink } from "@tabler/icons-react";
import type { ExploreItem } from "../explore/explore-items";
import { InviteVisual } from "./invite-visual";
import { CouponVisual } from "./coupon-visual";
import { site } from "@/lib/site";

export const referralItems: ExploreItem[] = [
  {
    icon: IconLink,
    tone: "blue",
    label: "Your link",
    title: "Share your link where you already talk.",
    body: "Copy it, or send it straight to WhatsApp, email or LinkedIn.",
    primary: { label: "Get your link", href: `${site.app}/app/billing?tab=referrals` },
    secondary: { label: "Docs", href: "/docs/referrals" },
    Visual: InviteVisual,
  },
  {
    icon: IconGift,
    tone: "amber",
    label: "Your reward",
    title: "A coupon, the moment they join.",
    body: "It works once, only on your account, and applies at checkout.",
    primary: { label: "How it works", href: "/docs/referrals#how" },
    secondary: { label: "Using coupons", href: "/docs/referrals#coupons" },
    Visual: CouponVisual,
  },
];
