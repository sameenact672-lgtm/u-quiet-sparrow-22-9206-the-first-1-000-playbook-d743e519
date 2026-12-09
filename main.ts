import { mkdirSync, writeFileSync } from "node:fs";

const firstThousandPlaybook = "Your first $1,000: pick one group with money and a recurring pain (dentists, realtors, coaches, local shops). Offer one fixed outcome in 7 days for $250 — e.g. 'I will rebuild your booking page and follow-up texts to recover missed appointments.' Make a one-page demo using their own business, then DM/email 30 owners a day: 'Made this for you; want me to install it?' Follow up twice. Close 4 clients = $1,000. Deliver fast, over-communicate daily, ask for payment upfront, then request a testimonial and one referral before expanding scope. No logo, no LLC, no course — sell proof, not potential.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", firstThousandPlaybook + "\n");
console.log(firstThousandPlaybook);
