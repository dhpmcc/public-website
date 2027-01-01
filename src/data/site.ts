export interface NavItem {
    label: string;
    href: string;
}

export interface SiteInfo {
    name: string;
    shortName: string;
    fullName: string;
    date: string;
    dateShort: string;
    location: string;
    address: string;
    entranceNote: string;
    fee: string;
    expectedStudents: string;
    format: string;
    year: string;
    startYear: number;
    description: string;
    registrationUrl: string;
    prospectusUrl: string;
    instagramUrl: string;
    bcaUrl: string;
    contactEmail: string;
    founderName: string;
    founderTitle: string;
    siteUrl: string;
}

export const SITE_INFO: SiteInfo = {
    name: "DHPMCC",
    shortName: "DHPMCC",
    fullName: "Daniel H. Plotnick Memorial Computing Competition",
    date: "Saturday, March 13, 2027",
    dateShort: "March 13, 2027",
    location: "Bergen County Academies",
    address: "200 Hackensack Avenue, Hackensack, NJ 07601",
    entranceNote: "Auditorium Entrance (not the Main Entrance)",
    fee: "$40",
    expectedStudents: "100-200 students",
    format: "In-person",
    year: "2027",
    startYear: 2026,
    description: "The Daniel H. Plotnick Memorial Computing Competition (DHPMCC) is an in-person competitive programming contest at Bergen County Academies in Hackensack, NJ.",
    registrationUrl: "https://forms.gle/okFUSDLCjxJ45rH19",
    prospectusUrl: "/prospectus2027.pdf",
    instagramUrl: "https://www.instagram.com/dhpmcc/",
    bcaUrl: "https://www.bergen.org/bergencountyacademies",
    contactEmail: "kabsek30@bergen.org",
    founderName: "Kabir Sekhon",
    founderTitle: "Founder and Organizer, DHPMCC",
    siteUrl: "https://dhpmcc.org",
};

export const NAV_ITEMS: NavItem[] = [
    { label: "Seminars", href: "/workshops-and-seminars" },
    { label: "FAQ", href: "/faq" },
    { label: "Rules", href: "/rules" },
    { label: "Team", href: "/team" },
];

export const POLICY_LINKS: NavItem[] = [
    { label: "Contest Rules", href: "/rules" },
    { label: "Code of Conduct", href: "/code-of-conduct" },
    { label: "Privacy Policy", href: "/privacy-policy" },
];

export const CONNECT_LINKS: NavItem[] = [
    { label: "Bergen County Academies", href: SITE_INFO.bcaUrl },
    { label: "Instagram (@dhpmcc)", href: SITE_INFO.instagramUrl },
];
