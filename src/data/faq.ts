export interface FaqItem {
    question: string;
    answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: "How do I register? Do I need an account on this website?",
        answer: "Nope! There is no login or account on this website. Registration happens ONLY through our Google Form ($40 fee). Once you register, we will email you updates about check-in and room assignments before March 13th.",
    },
    {
        question: "Who can participate?",
        answer: "DHPMCC is open to pre-college students who want to try competitive programming! We have two divisions: the High School Division (grades 9-12) and the Younger Students Division (everyone else, no requirements to enter). We expect around 100 to 200 students from middle schools and high schools across the area.",
    },
    {
        question: "Do I need competitive programming experience?",
        answer: "Not at all! Some schools don't have a team or a class for competitive programming, and a huge reason we started DHPMCC is to give those students a place to start. If you already compete, there will be plenty of challenging problems for you too :)",
    },
    {
        question: "Where should parents drop off and pick up?",
        answer: "Please use the Auditorium Entrance at Bergen County Academies (200 Hackensack Avenue, Hackensack, NJ 07601), NOT the Main Entrance. Check-in tables for both divisions will be right inside the Lobby starting at 8:15 AM, and dismissal runs from 3:00 to 3:30 PM.",
    },
    {
        question: "Is food provided? What if my student has dietary needs?",
        answer: "Yes! We will have free morning refreshments in the Gym starting at 8:15 AM (for students and parents!) and pizza lunch provided for every student from 12:00 to 12:30 PM. We will also sell snacks in the Lobby. If your child has food allergies or dietary restrictions, please note them on the registration form or email kabsek30@bergen.org.",
    },
    {
        question: "Can parents stay on campus during the contest?",
        answer: "Parents are welcome to grab a morning refreshment in the Gym during check-in and morning announcements, and to attend afternoon announcements and awards at 2:00 PM. During the actual contest window (9:45 AM - 12:00 PM), parents can't go into testing rooms or restricted hallways for fairness and security! If you urgently need to reach your child, just ask any volunteer in the Lobby or Gym and we will get them right away.",
    },
    {
        question: "What should I bring on contest day?",
        answer: "Bring your own laptop, charger, and whatever editor or IDE you like to code in. Make sure your laptop connects to Wi-Fi and your compiler or interpreter is already installed before you show up! A water bottle is great too (just no food or other drinks inside our carpeted CS rooms).",
    },
    {
        question: "What programming languages are supported?",
        answer: "You can submit solutions in C, C++17, Java, or Python 3.12. Everything runs in a sandboxed judging platform with standard time and memory limits. Just read from stdin and print to stdout.",
    },
    {
        question: "How does the contest work? Can I work with a team or use AI?",
        answer: "Each student works alone, no teams! Problems are original and in the style of USACO and ICPC. You submit code, and the judging platform checks it automatically. The use of AI (like ChatGPT, Copilot, etc.) is STRICTLY PROHIBITED during the contest, and proctors will be watching all testing rooms.",
    },
    {
        question: "What happens after the contest ends?",
        answer: "Lunch is from 12:00 to 12:30 PM in the Gym. Then from 12:30 to 2:00 PM, we have seminars (including a competitive programming workshop by Columbia ICPC Coach Christian Yongwhan Lim!) and afternoon game rooms. Awards, problem walkthroughs, and the raffle drawing run from 2:00 to 3:00 PM.",
    },
    {
        question: "What if I run into a technical problem during the contest?",
        answer: "Raise your hand and let a proctor know right away! Our volunteers will get a team leader or organizer to help you out. Please don't try to mess with the judging platform yourself.",
    },
    {
        question: "Who do I contact if I have a question?",
        answer: "Reach out to Kabir Sekhon at kabsek30@bergen.org! We will get back to you as soon as we can.",
    },
];
