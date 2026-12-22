/**
 * One place for identity + contact details. Edit here, it updates everywhere.
 * NOTE: `email` is published publicly on the site (mailto). Change or remove it
 * if you'd rather not expose it to scrapers.
 */
export const SITE = {
  name: 'George Wall',
  domain: 'georgewall.uk',
  url: 'https://www.georgewall.uk',
  role: 'Co-founder of INFLU and full-stack engineer',
  location: 'London',
  email: 'georgewall91@gmail.com',
  github: 'https://github.com/georgepwall1991',
  githubUser: 'georgepwall1991',
  avatar: 'https://avatars.githubusercontent.com/u/84231788?v=4',
  /** Roman-numeral year for the masthead flourish. */
  issueYear: 'MMXXVI',
  issueNo: '01',
} as const;

/** Short bio for structured data. The download figure comes from the build's NuGet fetch. */
export function siteBio(downloadsLabel: string): string {
  return `Co-founder of INFLU and full-stack engineer in London, with 14 years building software for asset managers and investment banks. I build .NET and React systems, iOS apps on the App Store, and Roslyn analysers with ${downloadsLabel} NuGet downloads.`;
}

/**
 * Public profiles, emitted as schema.org `sameAs` to disambiguate the person
 * entity for search engines and AI. Add verified URLs only. A 404 here is a
 * worse signal than an omission. To add LinkedIn/X, drop the full URL in below.
 */
export const SOCIALS: string[] = [
  'https://github.com/georgepwall1991',
  'https://www.nuget.org/profiles/GeorgeWall1991',
  // 'https://www.linkedin.com/in/<your-handle>',  // ← add when you have the URL
];
