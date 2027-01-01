export interface Sponsor {
    name: string;
    url?: string;
    logo?: string;
}

export interface SponsorGroups {
    main: Sponsor[];
    inKind: Sponsor[];
}

const SPONSOR_LIST: Record<string, Sponsor> = {
    bergen_county_academies: {
        name: "Bergen County Academies",
        url: "https://www.bergen.org/",
        logo: "/images/sponsors/bergen_county_academies.png",
    },
    jane_street: {
        name: "Jane Street",
        url: "https://www.janestreet.com/",
        logo: "/images/sponsors/jane_street.png",
    },
    eleven_labs: {
        name: "ElevenLabs",
        url: "https://elevenlabs.io/",
        logo: "/images/sponsors/eleven_labs.png",
    },
    art_of_problem_solving: {
        name: "Art of Problem Solving (AoPS)",
        url: "https://www.artofproblemsolving.com/",
        logo: "/images/sponsors/art_of_problem_solving.png",
    },
    brilliant: {
        name: "Brilliant",
        url: "https://www.brilliant.org/",
        logo: "/images/sponsors/brilliant.png",
    },
    mongodb: {
        name: "MongoDB",
        url: "https://www.mongodb.com/",
        logo: "/images/sponsors/mongodb.png",
    },
    non_trivial: {
        name: "Non-Trivial",
        url: "https://www.non-trivial.org/",
        logo: "/images/sponsors/non_trivial.png",
    },
    rise_research: {
        name: "RISE Research",
        url: "https://riseglobaleducation.com/",
        logo: "/images/sponsors/rise_research.png",
    },
    interview_cake: {
        name: "Interview Cake",
        url: "https://www.interviewcake.com/",
        logo: "/images/sponsors/interview_cake.png",
    },
    pcbway: {
        name: "PCBWay",
        url: "https://www.pcbway.com/",
        logo: "/images/sponsors/pcbway.png",
    },
    jvl_creative: {
        name: "JVL Creative",
        url: "https://jvlcreates.com/",
        logo: "/images/sponsors/jvl_creative.png",
    },
};

export const SPONSOR_GROUPS: SponsorGroups = {
    main: [
        SPONSOR_LIST.bergen_county_academies,
    ],
    inKind: [
        SPONSOR_LIST.jane_street,
        SPONSOR_LIST.eleven_labs,
        SPONSOR_LIST.art_of_problem_solving,
        SPONSOR_LIST.brilliant,
        SPONSOR_LIST.mongodb,
        SPONSOR_LIST.non_trivial,
        SPONSOR_LIST.rise_research,
        SPONSOR_LIST.interview_cake,
        SPONSOR_LIST.pcbway,
        SPONSOR_LIST.jvl_creative,
    ],
};
