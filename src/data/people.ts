export interface Speaker {
    name: string;
    role: string;
    lectureTopic: string;
    photo: string;
    bio: string;
    website?: string;
}

export interface TeamMember {
    name: string;
    role?: string;
    email?: string;
}

export const SEMINAR_SPEAKERS: Speaker[] = [
    {
        name: "Christian Yongwhan Lim",
        role: "Associate in Computer Science, Columbia University · Head Coach, Columbia ICPC",
        lectureTopic: "Competitive Programming and the ICPC",
        photo: "/images/speakers/christian_lim.jpg",
        bio: "Chief Architect at Probook and Head Coach of Columbia University's ICPC team, Christian mentors competitive programmers and builds AI systems with real algorithmic rigor.",
        website: "https://www.yongwhan.io/",
    },
];

export const COMPETITION_LEADERSHIP: TeamMember[] = [];

export const TEACHER_ADVISORS: TeamMember[] = [
    // Add faculty advisor details here once confirmed for public listing.
];
