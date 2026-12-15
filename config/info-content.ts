export const RULES_OF_PROCEDURE: ReadonlyArray<{ title: string; body: string }> = [
  { title: "Roll Call & Quorum", body: "At the start of each session, the Chair takes roll call. Delegates answer “present” or “present and voting”. A quorum of one-third of the committee is required before debate can begin." },
  { title: "Formal Debate", body: "Delegates speak only when recognised by the Chair and address remarks through the Chair. Direct conversation between delegates during formal debate is out of order." },
  { title: "Motions", body: "Delegates may raise motions to open debate, set the agenda, enter a moderated or unmoderated caucus, or close debate. Motions require a second and are put to a vote unless the Chair rules otherwise." },
  { title: "Points", body: "A Point of Personal Privilege addresses comfort or audibility. A Point of Order flags a procedural error. A Parliamentary Inquiry asks the Chair for clarification. Points are never debated." },
  { title: "Yields", body: "A delegate with remaining speaking time may yield to the Chair, to another delegate, or to questions. Yields to questions are limited to the remaining time on the clock." },
  { title: "Working Papers & Draft Resolutions", body: "Working papers outline early ideas and need no formal vote. Draft resolutions require sponsors and signatories, are introduced after a caucus, and may be amended before the committee votes." },
  { title: "Voting Procedure", body: "Procedural matters pass by simple majority. Substantive votes require a simple majority unless the committee is in a two-thirds voting mode. Delegates must vote “yes”, “no”, or “abstain”." },
  { title: "Decorum & Academic Integrity", body: "Formal address, respectful language, and business attire are expected at all times. Plagiarism, fabricated evidence, and disruptive behaviour may be addressed by the Chair." },
];

export const FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  { question: "What is MUNAIR?", answer: "MUNAIR is the Air Model United Nations conference hosted by Havajet Aviation High School in İzmir, Türkiye. The 3rd official session takes place on 5–6–7 March 2027." },
  { question: "Who can participate?", answer: "High school students from across Türkiye and beyond are welcome. Committees are offered at beginner, intermediate, and advanced levels, so both first-time and experienced delegates can take part." },
  { question: "Do I need MUN experience?", answer: "No. Many of our committees are beginner-friendly, and the academic team will share preparation materials before the conference. Experienced delegates can choose intermediate or advanced committees." },
  { question: "Which committees can I apply for?", answer: "Our 10 committees are UNFCCC, ITU, UN Women, IATA, TUA, ICAO, G20, International Court, TBMM, and F-JCC: House of the Dragons. You will rank your committee preferences in the delegate application." },
  { question: "How do I apply?", answer: "Choose Delegate, Delegation, Press Member, Administration Staff, or Chair Board on the Applications page. Each role links to its own application form." },
  { question: "Can I apply as a school delegation?", answer: "Yes. The Delegation application is for schools and organizations bringing a group of delegates. A head delegate or advisor submits the delegation as one coordinated group." },
  { question: "What is the conference fee?", answer: "Fee and payment details will be shared with accepted applicants by email. If you have a question before applying, contact us at airmodelunitednations@gmail.com." },
  { question: "What should I bring to the conference?", answer: "Bring a notebook, pen, device or printed materials if you prefer, and official identification. Business/smart-casual attire is expected, and a formal blazer or suit is recommended for opening and closing ceremonies." },
  { question: "How can I reach the venue?", answer: "The venue is Havajet Aviation High School in İzmir. Use the Google Maps link and map on the Schedule & Venue page to plan your route by car or public transport." },
];

export const SCHEDULE: ReadonlyArray<{ day: string; date: string; items: ReadonlyArray<{ time: string; title: string; detail: string }> }> = [
  {
    day: "Day 1",
    date: "Friday, 5 March 2027",
    items: [
      { time: "08:30", title: "Registration & Welcome", detail: "Check-in, badge collection, and light refreshments at the venue." },
      { time: "09:30", title: "Opening Ceremony", detail: "Welcome addresses from the Secretary-General and the host school in the conference hall." },
      { time: "10:30", title: "Committee Session I", detail: "Roll call, introductions, and setting the agenda." },
      { time: "12:30", title: "Lunch Break", detail: "Delegates are free to explore nearby options or use the designated lunch area." },
      { time: "13:30", title: "Committee Session II", detail: "Moderated caucus and opening debate on the agenda topics." },
      { time: "16:30", title: "Delegate Social", detail: "An informal networking break before the day closes." },
    ],
  },
  {
    day: "Day 2",
    date: "Saturday, 6 March 2027",
    items: [
      { time: "09:00", title: "Arrival & Morning Briefing", detail: "Chairs share the day’s speaking order and updates." },
      { time: "09:30", title: "Committee Session III", detail: "Unmoderated caucus and drafting of working papers." },
      { time: "12:30", title: "Lunch Break", detail: "Midday break." },
      { time: "13:30", title: "Committee Session IV", detail: "Draft resolutions, amendments, and coalition negotiations." },
      { time: "16:30", title: "Chair Consultations", detail: "Delegates may meet their Chairs to review draft resolutions." },
      { time: "17:30", title: "Close of Day", detail: "Sessions end; delegates depart from the venue." },
    ],
  },
  {
    day: "Day 3",
    date: "Sunday, 7 March 2027",
    items: [
      { time: "09:30", title: "Committee Session V", detail: "Final debate, amendments, and voting procedure." },
      { time: "11:30", title: "Closing Ceremony & Awards", detail: "Awards and closing remarks in the conference hall." },
      { time: "12:30", title: "Farewell Lunch", detail: "A final opportunity to connect with fellow delegates." },
      { time: "14:00", title: "Departures", detail: "Conference concludes. Safe travels!" },
    ],
  },
];
