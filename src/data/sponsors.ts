/**
 * Sponsor logo filenames in public/sponsors/
 * Add or remove entries to match files in that folder.
 */
export const sponsorLogos: string[] = [
  'Ripple-Logo.png',
  'Moonpay-logo.png',
  'Bitwise-logo.png',
  'Caleb-and-Brown.png',
  'Flarenetworks-logo.png',
  'uphold.png',
  'evernorth_logo_blue.png',
  'BLUPRYNT.png',
  'solanaLogo.png',
  'easya.png',
  'monerex.png',
  'pbn.jpg',
  'sigma.jpeg',
  'zbcn.png',
  'ballet.png',
  'itrust.png',
  'Merlin-Logo.png',
  'Canary-Capital-logo.png',
  'W3-SaaS.png',
  'Web3-Industries.png',
  '2025-winnerz.png',
]

export function sponsorLogoPath(filename: string): string {
  return `/sponsors/${filename}`
}
