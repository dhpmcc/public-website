export interface LanguageSpec {
    name: string;
    standard: string;
    notes: string;
}

export interface DivisionInfo {
    id: string;
    name: string;
    grades: string;
    summary: string;
    bullets: string[];
}

export interface ScheduleItem {
    time: string;
    event: string;
    location: string;
    description: string;
    link?: string;
    linkLabel?: string;
}

export interface ParentInfoItem {
    title: string;
    body: string;
}

export const CONTEST_LANGUAGES: LanguageSpec[] = [
    {
        name: "C",
        standard: "C17 / C11",
        notes: "Standard I/O via stdin and stdout (scanf / printf). GCC with -O2.",
    },
    {
        name: "C++",
        standard: "C++17",
        notes: "Great choice if you want fast execution. Standard library only (no third-party headers).",
    },
    {
        name: "Java",
        standard: "Java 17 / 21",
        notes: "OpenJDK javac. Fast I/O is a good idea for bigger test cases.",
    },
    {
        name: "Python",
        standard: "Python 3.12",
        notes: "CPython 3.12. Use sys.stdin.readline if you're reading a lot of input.",
    },
];

export const DIVISIONS: DivisionInfo[] = [
    {
        id: "high-school",
        name: "High School Division",
        grades: "Grades 9-12",
        summary: "For high school students, whether you already compete in USACO or this is your first contest.",
        bullets: [
            "Open to students in grades 9 to 12.",
            "Original USACO and ICPC style problems, starting approachable and ramping up to Silver/Gold level algorithms.",
            "Covers topics like greedy thinking, sorting, graphs, dynamic programming, and data structures.",
            "Separate scoreboard, medals, and prizes for top finishers.",
        ],
    },
    {
        id: "younger-students",
        name: "Younger Students Division",
        grades: "Everyone else (grades 8 & under)",
        summary: "No requirements to enter! Made so younger students don't have to compete directly against high schoolers.",
        bullets: [
            "Open to middle schoolers and younger students, no prior contest experience needed.",
            "A really good first competition if you like math, logic, and puzzles.",
            "Focuses on careful implementation, patterns, loops, conditionals, and problem solving.",
            "Dedicated scoreboard, recognition, and prizes just for this division.",
        ],
    },
];

export const CONTEST_SCHEDULE: ScheduleItem[] = [
    {
        time: "8:15 - 9:15 AM",
        event: "Check-in & Refreshments",
        location: "Auditorium Entrance, Lobby & Gym",
        description: "Arrive through the Auditorium Entrance (not the Main Entrance!). Grab your ID sticker, program notes, and raffle ticket at your division's table in the Lobby, then head into the Gym for morning refreshments.",
    },
    {
        time: "9:15 - 9:45 AM",
        event: "Morning Announcements",
        location: "Gym",
        description: "Welcome remarks, contest rules, how to use the judging platform, and room assignments.",
    },
    {
        time: "9:45 AM - 12:00 PM",
        event: "Contest",
        location: "Assigned Testing Rooms",
        description: "You work on your own! Original algorithmic problems with time and memory limits. No AI, no teams, and no outside help.",
    },
    {
        time: "12:00 - 12:30 PM",
        event: "Lunch",
        location: "Gym",
        description: "Pizza lunch is provided for all students, volunteers, and staff :)",
    },
    {
        time: "12:30 - 2:00 PM",
        event: "Seminars & Afternoon Games",
        location: "Gym, Testing & CS Rooms",
        description: "Hear from guest speakers including Columbia ICPC Coach Christian Yongwhan Lim, or hang out in our afternoon game rooms!",
        link: "/workshops-and-seminars",
        linkLabel: "See workshops & speakers",
    },
    {
        time: "2:00 - 3:00 PM",
        event: "Afternoon Announcements & Awards",
        location: "Gym",
        description: "Problem walkthroughs, raffle drawing, division winners, and prizes!",
    },
    {
        time: "3:00 - 3:30 PM",
        event: "Dismissal",
        location: "Lobby / Auditorium Entrance",
        description: "Head home through the Auditorium Entrance Lobby. Thanks for coming!!",
    },
];

export const PARENT_INFO: ParentInfoItem[] = [
    {
        title: "Where to drop off & pick up",
        body: "Use the Auditorium Entrance at 200 Hackensack Avenue, Hackensack, NJ 07601 (NOT the Main Entrance). Check-in starts at 8:15 AM, and dismissal runs from 3:00 to 3:30 PM in the same Lobby area.",
    },
    {
        title: "Food & snacks",
        body: "Morning refreshments are free in the Gym starting at 8:15 AM (for both students and parents!), and pizza lunch is provided for every student from 12:00 to 12:30 PM. We will also be selling snacks in the Lobby throughout the day.",
    },
    {
        title: "What your student should bring",
        body: "A laptop, a charger, and whatever editor or compiler they are comfortable with (make sure it works on Wi-Fi before arriving!). Water is totally fine, though please no food or other drinks inside carpeted CS rooms.",
    },
    {
        title: "Supervision & campus areas",
        body: "Students are supervised by BCA faculty advisors and trained student volunteers in every testing room, seminar, and game room. For fairness and security, parents shouldn't enter testing areas during the contest window. If you urgently need your child, just tell any volunteer in the Lobby or Gym.",
    },
];
