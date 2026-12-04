// ARRAY OF OBJECTS:
// Stores all 50 regular citizen scenarios, 4 answer choices, and their resilience point changes.
const scenarios = [
  // Round 1: Everyday town problems
  {
    problem: "Mayor! There is trash all over our neighborhood. Nobody is cleaning it up!",
    choices: [
      { text: "A. Ignore it.", points: -10 },
      { text: "B. Tell everyone to clean it themselves.", points: -5 },
      { text: "C. Organize a community cleanup and add more trash bins.", points: 10 },
      { text: "D. Hire a small cleanup crew.", points: 5 }
    ]
  },
  {
    problem: "Our neighborhood park is broken, and children have nowhere to play!",
    choices: [
      { text: "A. Close the park forever.", points: -10 },
      { text: "B. Repair the playground and ask residents what improvements they want.", points: 10 },
      { text: "C. Tell families to play somewhere else.", points: -5 },
      { text: "D. Put up a warning sign and fix it later.", points: 5 }
    ]
  },
  {
    problem: "My family can’t afford groceries this week!",
    choices: [
      { text: "A. Start a food bank and emergency food program.", points: 10 },
      { text: "B. Tell them to wait until next month.", points: -10 },
      { text: "C. Give them a list of local food resources.", points: 5 },
      { text: "D. Ignore the problem.", points: -5 }
    ]
  },
  {
    problem: "The streetlights on my road stopped working. It’s dangerous at night!",
    choices: [
      { text: "A. Tell people to bring flashlights.", points: -5 },
      { text: "B. Schedule repairs and provide temporary lighting.", points: 10 },
      { text: "C. Wait for someone else to report it.", points: -10 },
      { text: "D. Put up a temporary warning sign.", points: 5 }
    ]
  },
  {
    problem: "My house flooded after the storm. I don’t know what to do!",
    choices: [
      { text: "A. Tell them flooding is part of life.", points: -10 },
      { text: "B. Help them find emergency shelter and repair assistance.", points: 10 },
      { text: "C. Give them a list of contractors.", points: 5 },
      { text: "D. Tell them to move away.", points: -5 }
    ]
  },
  {
    problem: "There aren’t enough jobs in our town!",
    choices: [
      { text: "A. Create job-training programs and support local businesses.", points: 10 },
      { text: "B. Tell everyone to find jobs somewhere else.", points: -5 },
      { text: "C. Host a community job fair.", points: 5 },
      { text: "D. Do nothing.", points: -10 }
    ]
  },
  {
    problem: "The school roof is leaking, and students are getting wet!",
    choices: [
      { text: "A. Tell students to bring umbrellas.", points: -10 },
      { text: "B. Close the school without making another plan.", points: -5 },
      { text: "C. Arrange temporary safe classrooms and repair the roof.", points: 10 },
      { text: "D. Put buckets under the leaks.", points: 5 }
    ]
  },
  {
    problem: "Our water supply looks dirty!",
    choices: [
      { text: "A. Tell everyone to keep drinking it.", points: -10 },
      { text: "B. Investigate the water, warn residents, and provide safe drinking water.", points: 10 },
      { text: "C. Tell people to buy bottled water themselves.", points: -5 },
      { text: "D. Ask residents to report any sickness.", points: 5 }
    ]
  },
  {
    problem: "My elderly neighbor lives alone and can’t get groceries!",
    choices: [
      { text: "A. Create a volunteer grocery delivery program.", points: 10 },
      { text: "B. Tell the neighbor to ask family members.", points: -5 },
      { text: "C. Give the neighbor a list of delivery services.", points: 5 },
      { text: "D. Ignore it.", points: -10 }
    ]
  },
  {
    problem: "There are potholes everywhere, and cars keep getting damaged!",
    choices: [
      { text: "A. Tell drivers to avoid the roads.", points: -5 },
      { text: "B. Repair the most dangerous potholes first and create a road maintenance plan.", points: 10 },
      { text: "C. Put up warning signs.", points: 5 },
      { text: "D. Wait until someone gets hurt.", points: -10 }
    ]
  },
  // Round 2: Emergencies and disasters
  {
    problem: "A huge storm is coming, and nobody knows what to do!",
    choices: [
      { text: "A. Create an emergency alert and evacuation plan.", points: 10 },
      { text: "B. Tell everyone not to worry.", points: -10 },
      { text: "C. Post a storm warning on social media.", points: 5 },
      { text: "D. Wait until the storm arrives.", points: -5 }
    ]
  },
  {
    problem: "A fire has damaged several homes!",
    choices: [
      { text: "A. Blame the homeowners.", points: -10 },
      { text: "B. Help families find shelter and provide emergency supplies.", points: 10 },
      { text: "C. Tell everyone to contact insurance companies.", points: 5 },
      { text: "D. Ask residents to rebuild on their own.", points: -5 }
    ]
  },
  {
    problem: "The electricity has been out for two days!",
    choices: [
      { text: "A. Tell everyone to use candles.", points: -5 },
      { text: "B. Contact utility crews and open a charging and cooling center.", points: 10 },
      { text: "C. Wait for the electricity to return.", points: -10 },
      { text: "D. Give residents updates about repair progress.", points: 5 }
    ]
  },
  {
    problem: "A tree fell across the main road!",
    choices: [
      { text: "A. Organize safe removal and arrange an alternative route.", points: 10 },
      { text: "B. Tell drivers to push it out of the way.", points: -10 },
      { text: "C. Put up road closure signs.", points: 5 },
      { text: "D. Ignore it.", points: -5 }
    ]
  },
  {
    problem: "There is a heat wave, and people are getting sick!",
    choices: [
      { text: "A. Open cooling centers and provide water to vulnerable residents.", points: 10 },
      { text: "B. Tell everyone to stay inside.", points: 5 },
      { text: "C. Tell people to deal with the heat.", points: -10 },
      { text: "D. Cancel outdoor town events but provide no other help.", points: -5 }
    ]
  },
  {
    problem: "A family lost everything in a house fire!",
    choices: [
      { text: "A. Start a donation and emergency housing program.", points: 10 },
      { text: "B. Tell them to start over.", points: -10 },
      { text: "C. Give them a list of charities.", points: 5 },
      { text: "D. Ask them to wait for insurance.", points: -5 }
    ]
  },
  {
    problem: "The river is rising, and our homes might flood!",
    choices: [
      { text: "A. Tell residents the river will probably go down.", points: -10 },
      { text: "B. Provide evacuation warnings, safe routes, and emergency shelters.", points: 10 },
      { text: "C. Put up flood warning signs.", points: 5 },
      { text: "D. Wait until water enters the homes.", points: -5 }
    ]
  },
  {
    problem: "An emergency shelter is overcrowded!",
    choices: [
      { text: "A. Find additional safe shelter locations and organize supplies.", points: 10 },
      { text: "B. Turn people away.", points: -10 },
      { text: "C. Ask families to share space.", points: -5 },
      { text: "D. Bring in extra blankets and food.", points: 5 }
    ]
  },
  {
    problem: "The town’s emergency siren isn’t working!",
    choices: [
      { text: "A. Repair the siren and set up backup emergency alerts.", points: 10 },
      { text: "B. Ignore it until the next emergency.", points: -10 },
      { text: "C. Tell residents to watch the news.", points: 5 },
      { text: "D. Put a sign on the siren saying it’s broken.", points: -5 }
    ]
  },
  {
    problem: "People are panicking because nobody knows where to get help!",
    choices: [
      { text: "A. Tell everyone to calm down.", points: -5 },
      { text: "B. Open an emergency information center and share regular updates.", points: 10 },
      { text: "C. Post one announcement and stop giving updates.", points: 5 },
      { text: "D. Avoid talking about the emergency.", points: -10 }
    ]
  },
  // Round 3: Community and relationships
  {
    problem: "Kids in our neighborhood are being bullied!",
    choices: [
      { text: "A. Ignore it because kids will be kids.", points: -10 },
      { text: "B. Create anti-bullying programs and safe ways to report problems.", points: 10 },
      { text: "C. Tell parents to handle it themselves.", points: -5 },
      { text: "D. Organize a school meeting about bullying.", points: 5 }
    ]
  },
  {
    problem: "People in our town keep arguing and fighting!",
    choices: [
      { text: "A. Organize community meetings and conflict-resolution activities.", points: 10 },
      { text: "B. Arrest everyone who argues.", points: -10 },
      { text: "C. Tell people to stop talking to each other.", points: -5 },
      { text: "D. Put up signs asking everyone to be kind.", points: 5 }
    ]
  },
  {
    problem: "There is nowhere for teenagers to hang out safely!",
    choices: [
      { text: "A. Build a youth center with activities and supervision.", points: 10 },
      { text: "B. Tell teenagers to stay home.", points: -5 },
      { text: "C. Organize occasional youth events.", points: 5 },
      { text: "D. Ban teenagers from gathering in public.", points: -10 }
    ]
  },
  {
    problem: "Our town doesn’t include people with disabilities!",
    choices: [
      { text: "A. Make public spaces more accessible and ask residents what they need.", points: 10 },
      { text: "B. Tell them to find another place to go.", points: -10 },
      { text: "C. Add a few accessibility signs.", points: 5 },
      { text: "D. Promise to fix it someday.", points: -5 }
    ]
  },
  {
    problem: "Our community doesn’t have activities for families!",
    choices: [
      { text: "A. Organize affordable community events for all ages.", points: 10 },
      { text: "B. Tell families to entertain themselves.", points: -10 },
      { text: "C. Host one small community event.", points: 5 },
      { text: "D. Make events expensive so the town earns money.", points: -5 }
    ]
  },
  {
    problem: "Our local library might close because it doesn’t have enough funding!",
    choices: [
      { text: "A. Find funding and organize community support for the library.", points: 10 },
      { text: "B. Let it close without trying to help.", points: -10 },
      { text: "C. Ask residents to donate books.", points: 5 },
      { text: "D. Replace it with a parking lot.", points: -5 }
    ]
  },
  {
    problem: "New families moving here don’t feel welcome!",
    choices: [
      { text: "A. Create a welcoming program and community introductions.", points: 10 },
      { text: "B. Tell them to figure things out themselves.", points: -5 },
      { text: "C. Give them a town information guide.", points: 5 },
      { text: "D. Refuse to help newcomers.", points: -10 }
    ]
  },
  {
    problem: "Our town has no safe place for homeless people to sleep!",
    choices: [
      { text: "A. Develop safe emergency shelter and connect people with support services.", points: 10 },
      { text: "B. Move homeless people out of town.", points: -10 },
      { text: "C. Give out a list of shelters in nearby towns.", points: 5 },
      { text: "D. Tell them to sleep somewhere else.", points: -5 }
    ]
  },
  {
    problem: "People feel lonely, and nobody checks on them!",
    choices: [
      { text: "A. Start neighborhood check-in and community volunteer programs.", points: 10 },
      { text: "B. Tell people to make friends.", points: -5 },
      { text: "C. Host a community gathering.", points: 5 },
      { text: "D. Ignore the problem.", points: -10 }
    ]
  },
  {
    problem: "Our town’s community center is falling apart!",
    choices: [
      { text: "A. Inspect it, repair safety problems, and create a maintenance plan.", points: 10 },
      { text: "B. Close it forever.", points: -5 },
      { text: "C. Put up a fresh coat of paint without checking the building.", points: -10 },
      { text: "D. Ask residents to help with a cleanup day.", points: 5 }
    ]
  },
  // Round 4: Money, health, and education
  {
    problem: "My family can’t afford the medicine we need!",
    choices: [
      { text: "A. Connect families with affordable healthcare and assistance programs.", points: 10 },
      { text: "B. Tell them to stop buying medicine.", points: -10 },
      { text: "C. Give them information about available health resources.", points: 5 },
      { text: "D. Ignore their request.", points: -5 }
    ]
  },
  {
    problem: "Our school doesn’t have enough books and supplies!",
    choices: [
      { text: "A. Create a school supply donation program and seek education funding.", points: 10 },
      { text: "B. Tell students to share one pencil.", points: -5 },
      { text: "C. Ask local businesses to donate supplies.", points: 5 },
      { text: "D. Stop buying school supplies.", points: -10 }
    ]
  },
  {
    problem: "Many families are struggling to pay their rent!",
    choices: [
      { text: "A. Connect families with housing assistance and emergency rent support.", points: 10 },
      { text: "B. Tell landlords to kick everyone out.", points: -10 },
      { text: "C. Give families information about assistance programs.", points: 5 },
      { text: "D. Tell everyone to find cheaper homes.", points: -5 }
    ]
  },
  {
    problem: "Our town doesn’t have enough doctors or healthcare services!",
    choices: [
      { text: "A. Work to attract healthcare providers and improve access to clinics.", points: 10 },
      { text: "B. Tell residents to travel to another town.", points: -5 },
      { text: "C. Share information about nearby healthcare services.", points: 5 },
      { text: "D. Pretend there isn’t a problem.", points: -10 }
    ]
  },
  {
    problem: "Students are falling behind in school!",
    choices: [
      { text: "A. Create tutoring programs and provide extra learning support.", points: 10 },
      { text: "B. Tell students they aren’t trying hard enough.", points: -5 },
      { text: "C. Give students extra homework without support.", points: -10 },
      { text: "D. Organize a volunteer tutoring day.", points: 5 }
    ]
  },
  {
    problem: "Small businesses are losing money and might close!",
    choices: [
      { text: "A. Create small-business support programs and connect owners with resources.", points: 10 },
      { text: "B. Tell businesses to close if they can’t survive.", points: -10 },
      { text: "C. Organize a town shopping day to support local businesses.", points: 5 },
      { text: "D. Ignore their concerns.", points: -5 }
    ]
  },
  {
    problem: "Some children don’t have internet access for school!",
    choices: [
      { text: "A. Create free public internet access and device lending programs.", points: 10 },
      { text: "B. Tell them to use a neighbor’s internet.", points: -5 },
      { text: "C. Open the library for internet access.", points: 5 },
      { text: "D. Tell students to stop using computers.", points: -10 }
    ]
  },
  {
    problem: "The town is spending too much money, and people are worried!",
    choices: [
      { text: "A. Review the budget openly and prioritize essential services.", points: 10 },
      { text: "B. Spend more money without checking the budget.", points: -10 },
      { text: "C. Stop all town spending immediately.", points: -5 },
      { text: "D. Hold a public meeting about the budget.", points: 5 }
    ]
  },
  {
    problem: "Children are going hungry during school breaks!",
    choices: [
      { text: "A. Provide free meal programs during school holidays.", points: 10 },
      { text: "B. Tell parents to pack extra food.", points: -5 },
      { text: "C. Share information about local food banks.", points: 5 },
      { text: "D. Close the school cafeteria permanently.", points: -10 }
    ]
  },
  {
    problem: "Our town needs better transportation for people who can’t drive!",
    choices: [
      { text: "A. Improve public transportation and accessible transport services.", points: 10 },
      { text: "B. Tell them to walk.", points: -10 },
      { text: "C. Create a volunteer ride-sharing program.", points: 5 },
      { text: "D. Ask people to use taxis.", points: -5 }
    ]
  },
  // Round 5: Long-term resilience and tough choices
  {
    problem: "Our town keeps flooding every year. We need a permanent solution!",
    choices: [
      { text: "A. Invest in drainage improvements, flood prevention, and emergency planning.", points: 10 },
      { text: "B. Rebuild everything exactly the same way.", points: -10 },
      { text: "C. Put up more flood warning signs.", points: 5 },
      { text: "D. Tell residents to get used to flooding.", points: -5 }
    ]
  },
  {
    problem: "There aren’t enough trees, and our town is getting hotter!",
    choices: [
      { text: "A. Start a tree-planting and green-space improvement program.", points: 10 },
      { text: "B. Cut down more trees to build parking lots.", points: -10 },
      { text: "C. Plant a few trees in the town square.", points: 5 },
      { text: "D. Ignore the temperature problem.", points: -5 }
    ]
  },
  {
    problem: "People are worried about crime in our neighborhood!",
    choices: [
      { text: "A. Improve neighborhood safety, lighting, community support, and prevention programs.", points: 10 },
      { text: "B. Tell everyone to buy security cameras.", points: -5 },
      { text: "C. Organize a neighborhood safety meeting.", points: 5 },
      { text: "D. Ignore their concerns.", points: -10 }
    ]
  },
  {
    problem: "Our town’s bridge is old and might be unsafe!",
    choices: [
      { text: "A. Arrange an engineering inspection and close it if necessary until it is safe.", points: 10 },
      { text: "B. Keep it open and hope nothing happens.", points: -10 },
      { text: "C. Put up a warning sign but take no further action.", points: -5 },
      { text: "D. Ask residents to avoid using it.", points: 5 }
    ]
  },
  {
    problem: "Our town is running out of money, but people still need help!",
    choices: [
      { text: "A. Protect essential services, review spending, and seek additional funding.", points: 10 },
      { text: "B. Cancel all support programs immediately.", points: -10 },
      { text: "C. Ask residents to donate money.", points: 5 },
      { text: "D. Spend the remaining money on decorations.", points: -5 }
    ]
  },
  {
    problem: "People are losing hope after so many problems in our town!",
    choices: [
      { text: "A. Bring residents together, celebrate progress, and create a recovery plan.", points: 10 },
      { text: "B. Tell everyone to stop complaining.", points: -10 },
      { text: "C. Give a motivational speech without taking action.", points: -5 },
      { text: "D. Organize a community celebration.", points: 5 }
    ]
  },
  {
    problem: "A lot of families are moving away because they don’t feel safe or supported!",
    choices: [
      { text: "A. Listen to residents and develop a long-term plan to improve safety and services.", points: 10 },
      { text: "B. Tell them they are free to leave.", points: -10 },
      { text: "C. Offer a town welcome-back event.", points: 5 },
      { text: "D. Lower taxes without checking the budget.", points: -5 }
    ]
  },
  {
    problem: "Our town isn’t prepared for another major disaster!",
    choices: [
      { text: "A. Build an emergency response plan, train volunteers, and stock essential supplies.", points: 10 },
      { text: "B. Hope another disaster never happens.", points: -10 },
      { text: "C. Print emergency information leaflets.", points: 5 },
      { text: "D. Wait until a disaster happens before preparing.", points: -5 }
    ]
  },
  {
    problem: "Residents feel like the mayor never listens to them!",
    choices: [
      { text: "A. Hold town meetings, listen to concerns, and share updates about actions taken.", points: 10 },
      { text: "B. Tell everyone that the mayor is always right.", points: -10 },
      { text: "C. Put a suggestion box in town hall.", points: 5 },
      { text: "D. Stop holding community meetings.", points: -5 }
    ]
  },
  {
    problem: "Mayor, our town has been through so much. How will you make sure we can recover and stay strong?",
    choices: [
      { text: "A. Work together, prepare for future challenges, support citizens, and learn from mistakes.", points: 10 },
      { text: "B. Promise that nothing bad will ever happen again.", points: -10 },
      { text: "C. Focus only on rebuilding buildings.", points: -5 },
      { text: "D. Tell everyone to solve their own problems.", points: -10 }
    ]
  }
];

// ARRAY OF OBJECTS:
// 10 Tricky Citizen scenarios (+15 for best response, -15 for wrong responses).
const trickyScenarios = [
  {
    tricky: true,
    title: "The Angry Business Owner",
    problem: "Mayor! My business is losing money! I want you to give me ALL the town’s money or I’m leaving!",
    choices: [
      { text: "A. “I’ll give you all the town’s money!”", points: -15 },
      { text: "B. “Let’s discuss a fair business support program.”", points: 15 },
      { text: "C. “That’s not my problem!”", points: -15 },
      { text: "D. “You should just close your business.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Impatient Citizen",
    problem: "I reported a broken road yesterday! Why isn’t it fixed already?!",
    choices: [
      { text: "A. “Stop complaining!”", points: -15 },
      { text: "B. “I’ll promise to fix it in one hour!”", points: -15 },
      { text: "C. “I’ll explain the repair timeline and put safety measures in place.”", points: 15 },
      { text: "D. “Just find another road.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Blaming Neighbor",
    problem: "My house flooded because of the town! You need to pay for EVERYTHING!",
    choices: [
      { text: "A. “That’s not my responsibility.”", points: -15 },
      { text: "B. “I’ll investigate what happened and help you find emergency assistance.”", points: 15 },
      { text: "C. “I’ll pay for everything without asking questions.”", points: -15 },
      { text: "D. “You should have bought a better house.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Rule Breaker",
    problem: "I know the park is closed for repairs, but I want special permission to use it!",
    choices: [
      { text: "A. “Sure, go ahead!”", points: -15 },
      { text: "B. “I’ll reopen it immediately.”", points: -15 },
      { text: "C. “You can do whatever you want.”", points: -15 },
      { text: "D. “The park isn’t safe right now, but I’ll help you find another place to play.”", points: 15 }
    ]
  },
  {
    tricky: true,
    title: "The Greedy Citizen",
    problem: "I want free groceries, free housing, AND free electricity! Everyone else can pay!",
    choices: [
      { text: "A. “I’ll give you everything!”", points: -15 },
      { text: "B. “You don’t deserve any help!”", points: -15 },
      { text: "C. “Let’s look at your needs and connect you with the support programs available.”", points: 15 },
      { text: "D. “You should stop asking for things.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Rumor Spreader",
    problem: "I heard the town’s water is poisoned! Everyone should panic!",
    choices: [
      { text: "A. “Everyone should stop drinking water immediately, forever!”", points: -15 },
      { text: "B. “I’ll investigate the water and share verified information with everyone.”", points: 15 },
      { text: "C. “That’s definitely not true!”", points: -15 },
      { text: "D. “Let’s just ignore the rumors.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Threatening Citizen",
    problem: "If you don’t fix my problem today, I’ll make sure everyone hates you!",
    choices: [
      { text: "A. “Don’t threaten me!”", points: -15 },
      { text: "B. “Fine! I’ll give you whatever you want!”", points: -15 },
      { text: "C. “I don’t care what you think!”", points: -15 },
      { text: "D. “I’ll listen to your concerns and work through a fair solution.”", points: 15 }
    ]
  },
  {
    tricky: true,
    title: "The Selfish Neighbor",
    problem: "I don’t care if other neighborhoods are struggling. Fix MY neighborhood first!",
    choices: [
      { text: "A. “Your neighborhood gets everything!”", points: -15 },
      { text: "B. “I’ll ignore your neighborhood!”", points: -15 },
      { text: "C. “I’ll prioritize areas based on safety and need so everyone gets fair support.”", points: 15 },
      { text: "D. “You can fix your neighborhood yourself.”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Complainer",
    problem: "Nothing you do is good enough! Our town is terrible, and you are a terrible mayor!",
    choices: [
      { text: "A. “You’re a terrible citizen!”", points: -15 },
      { text: "B. “Tell me what needs improvement, and let’s work together on a solution.”", points: 15 },
      { text: "C. “Then move away!”", points: -15 },
      { text: "D. “Everything is perfect, so stop complaining!”", points: -15 }
    ]
  },
  {
    tricky: true,
    title: "The Impossible Demander",
    problem: "I want a brand-new hospital, school, and shopping mall built by tomorrow! If not, you’re useless!",
    choices: [
      { text: "A. “I’ll spend the entire town budget right now!”", points: -15 },
      { text: "B. “That’s impossible, so forget it!”", points: -15 },
      { text: "C. “I’ll promise to finish everything tomorrow!”", points: -15 },
      { text: "D. “Let’s identify the town’s biggest needs and create a realistic plan with a budget and timeline.”", points: 15 }
    ]
  }
];

// VARIABLES:
// Tracks the shuffled deck, current citizen index, and starting resilience score.
let gameDeck = [];
let currentIndex = 0;
let resilienceScore = 50;

// FUNCTION:
// Combines the 50 regular and 10 tricky scenarios and shuffles them randomly.
function buildShuffledDeck() {
  gameDeck = [...scenarios, ...trickyScenarios];
  for (let i = gameDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [gameDeck[i], gameDeck[j]] = [gameDeck[j], gameDeck[i]];
  }
}

// FUNCTION:
// Gives each stick-figure visitor a random head color and optional hat, glasses, or spiky hair.
function randomizeCitizenLook() {
  const headColors = ["#fff9c4", "#ffd6a5", "#caffbf", "#bdb2ff", "#ffc6ff", "#a0c4ff"];
  const randomColor = headColors[Math.floor(Math.random() * headColors.length)];
  document.getElementById("citizenHead").setAttribute("fill", randomColor);

  document.getElementById("accHat").classList.toggle("hidden", Math.random() > 0.35);
  document.getElementById("accGlasses").classList.toggle("hidden", Math.random() > 0.4);
  document.getElementById("accHair").classList.toggle("hidden", Math.random() > 0.45);
}

// FUNCTION:
// Displays the current citizen's problem, random look, and 4 dialogue buttons.
function loadScenario() {
  const current = gameDeck[currentIndex];
  randomizeCitizenLook();

  document.getElementById("roundText").textContent =
    "Citizen " + (currentIndex + 1) + " of " + gameDeck.length;

  const problemBox = document.getElementById("problemText");
  if (current.tricky) {
    problemBox.innerHTML =
      '<span class="tricky-badge">TRICKY CITIZEN: ' +
      current.title +
      "</span><br>" +
      current.problem;
  } else {
    problemBox.textContent = current.problem;
  }

  const buttons = document.querySelectorAll(".choice-btn");
  buttons.forEach((button, index) => {
    button.textContent = current.choices[index].text;
  });
}

// Build the shuffled 60-citizen deck and load Citizen 1
buildShuffledDeck();
loadScenario();