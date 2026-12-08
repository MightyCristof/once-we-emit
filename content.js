/* =====================================================================
   ONCE WE EMIT, WE COMMIT  —  GAME CONTENT FILE
   ===================================================================== */

window.GAME = {

  /* ------------------------------------------------------------------
     NAMES — edit these to rename anyone, everywhere in the game
     ------------------------------------------------------------------ */
  names: {
    mentor: "Teo",
    mentorFull: "Mr. Teo Villanueva",
    copier: "Bertha",
    school: "Palouse Hills Middle School",
    maya: "Maya",     mayaLast: "Thompson",
    diego: "Diego",   diegoLast: "Ramírez",
    amara: "Amara",   amaraLast: "Brooks",
    jordan: "Jordan", jordanLast: "Kessler",
    kai: "Kai",       kaiLast: "Nakamura",
    dad: "Mr. Kessler",
    dadFull: "Rick Kessler",
    you: "You"
  },

  /* ------------------------------------------------------------------
     LOOKS — the doodle avatar and speech-bubble color for each speaker
     color: shirt/sweater AND speech bubble color
     hair styles: "long", "short", "curly", "puffs", "bun", "none"
     extras (any mix): "beard", "glasses", "cap", "headphones", "beret"
     ------------------------------------------------------------------ */
  looks: {
    mentor: { color: "#1f4d3a", skin: "#c68a5e", hair: "#3d3833", style: "short",  extras: ["beard", "glasses"] },
    maya:   { color: "#7a4fa3", skin: "#f2cfb0", hair: "#5b3a22", style: "long",   extras: ["beret"] },
    diego:  { color: "#c4561d", skin: "#b9805a", hair: "#241a14", style: "curly",  extras: ["cap"] },
    amara:  { color: "#127f86", skin: "#7a4a30", hair: "#1e1410", style: "puffs",  extras: [] },
    jordan: { color: "#8a6420", skin: "#f0c9a6", hair: "#c9a050", style: "short",  extras: [] },
    kai:    { color: "#2f62b8", skin: "#e6be98", hair: "#1c1c22", style: "short",  extras: ["glasses", "headphones"] },
    dad:    { color: "#6b4a32", skin: "#e8b995", hair: "#8a7a68", style: "short",  extras: ["cap", "beard"] },
    you:    { color: "#c8312b", skin: "#dca883", hair: "#4a2c1d", style: "short",  extras: [] },
    copier: { color: "#6b6f6c" }   /* the copier is drawn as a copier */
  },

  title: `Once We Emit, We Commit`,
  subtitle: `A game about teaching climate change, based on *The Climate Action Handbook* by Heidi Roop`,
  startButton: `Start the school year`,

  /* Shown in the year-in-review screen. "strength" is the one-line intro. */
  students: [
    { id: "maya",   strength: `The class artist, filling every margin with drawings. Lives for snow days.` },
    { id: "diego",  strength: `The weather expert. His family runs a roofing company.` },
    { id: "amara",  strength: `The data expert who labels everything. Has asthma.` },
    { id: "jordan", strength: `The debate star from a wheat-farming family.` },
    { id: "kai",    strength: `The gamer who always asks, "But does it actually work?"` }
  ],

  /* "desc" shows in the badge reveal and when you hover a letter in the top bar. */
  badges: [
    { id: "acknowledge", letter: "A", name: `Acknowledge the harm`,
      desc: `Name who is being hurt by climate change and pollution, and why it isn't random.` },
    { id: "demand",      letter: "D", name: `Demand accountability`,
      desc: `Ask who caused the harm and who is responsible for fixing it.` },
    { id: "address",     letter: "A", name: `Address racism, power, and privilege`,
      desc: `Look at how past decisions put some communities at greater risk, and whose voices were left out.` },
    { id: "prioritize",  letter: "P", name: `Prioritize equity`,
      desc: `Put the people most at risk first when choosing what to do.` },
    { id: "transform",   letter: "T", name: `Transform systems`,
      desc: `Change the rules, structures, and institutions, not just individual habits.` }
  ],

  /* The Handbook button (top bar) opens these three pages anytime. */
  handbook: [
    { title: `100 choices`,
      text: `It's 100 short actions, one or two pages each. Energy, food, travel, health, voting, schools. Every one ends with a question: *Will you...?* And here's the twist: she refuses to rank them. No "top ten." She warns against *carbon tunnel vision* and *single-action bias*, the idea that doing one thing means you're done.` },
    { title: `Two kinds of action`,
      text: `Her big sorting idea: *mitigation* keeps the problem from getting worse, and *adaptation* prepares us for the changes already locked in. Some actions do both. Her favorite example? Healthy soil. It stores carbon *and* soaks up floodwater. Which, around here, is pretty important.` },
    { title: `Choose everywhere`,
      text: `She's honest that climate change doesn't hit everyone equally. Where you live, your income, the color of your skin: they all shape your risk. Her refrain is "we still choose, but there's no time to waste."` }
  ],

  /* ------------------------------------------------------------------
     SCENES — played in this order.
     quarter: sets the sky (prologue, q1, q2, q3, q4, june)
     type: "name" | "story"
     lines: shown one at a time before the choices
     choices: each gives a card, and may give a heart and/or a badge
     after: lines shown after any choice
     ------------------------------------------------------------------ */
  scenes: [

    { id: "P1", quarter: "prologue", label: `Prologue`, title: `Name tag`, type: "name",
      lines: [
        { n: `August. {school}. The hallway smells like floor wax and nervous energy. A blank name tag waits on your new classroom door.` }
      ],
      prompt: `Choose a title and type your last name. Your students will call you this all year.`
    },

    { id: "P2", quarter: "prologue", label: `Prologue`, title: `The hand-off`, type: "story",
      lines: [
        { n: `A man in hiking boots leans in your doorway, holding a mug that reads *WORLD'S OKAYEST MENTOR*.` },
        { s: "mentor", t: `You must be {T}! My name is {mentor} Villanueva, 8th-grade science teacher for 22 years and counting. I'm your mentor, which mostly means I know where the good stapler is.` },
        { s: "mentor", t: `First, though, every new teacher gets one of these from me. *(He slides a book across the desk.)* *The Climate Action Handbook*, by Heidi Roop. She's a climate scientist. Give me sixty seconds.` },
        { flips: true },
        { s: "mentor", t: `That last page is the one I want you to remember. *(He grabs a marker and writes five letters across your whiteboard.)* A-D-A-P-T. This year, you're going to earn every one of them.` },
        { badgeReveal: `They start greyed out. You earn them through the choices you make in your classroom this year. Hover over (or tap) a letter in the top bar anytime to see what it stands for.` },
        { s: "mentor", t: `Keep the book on your desk. Steal everything.` }
      ],
      next: `Thanks, {mentor}`
    },

    { id: "P3", quarter: "prologue", label: `Prologue`, title: `Welcome to the Palouse`, type: "story",
      lines: [
        { n: `{mentor} walks you to the window. Rolling golden hills run to the horizon. A haze softens the edges.` },
        { s: "mentor", t: `The book has a map of climate impacts for every U.S. region. Ours is the Northwest.` },
        { panel: `The Northwest, from the book's regional map`,
          items: [
            `Warmed nearly 2°F since 1900.`,
            `Less snowpack, warmer streams, and growing wildfire risk.`,
            `Threats to salmon, water supplies, farms, health, cultural heritage, and outdoor recreation.`
          ] },
        { s: "mentor", t: `Remember the heat wave in June 2021? Scientists found it would have been impossible without human-caused climate change. Hundreds of people died across Washington, Oregon, and B.C. The book says heat like that could come back every 5 to 10 years.`}, 
        { s: "mentor", t: `Your students remember it. Some of them remember it *a lot*.` },
        { s: "mentor", t: `Good news, though: UW's Climate Impacts Group has been helping Northwest communities prepare for over 25 years. Roop says to look to local climate science leaders.` },
        { n: `{copier} the copier, down the hall, beeps three times.` },
        { s: "copier", t: `ERROR 0001: SCHOOL YEAR DETECTED.`, code: true },
        { s: "mentor", t: `She does that... you'll get used to it.` }
      ],
      next: `Begin the school year`
    },

    /* ======================= QUARTER 1 ======================= */

    { id: "1.1", quarter: "q1", label: `Quarter 1 · Fall`, title: `Day one`, type: "story",
      lines: [
        { n: `First day. Thirty-one seventh graders, one broken pencil sharpener, and a schedule that says "Science, Period 3."` },
        { s: "mentor", t: `*(pops their head in)* Roop's Action 2 says to start from strengths and passions, but it's your room. **How do you want to meet them?**` }
      ],
      choices: [
        { label: `Hand out a "strengths and passions" survey`,
          response: [
            { n: `Students write what they're good at and what they love. {kai} writes "video games (expert level)." {maya} just draws a mountain.` },
            { s: "mentor", t: `Roop asks every reader: what strengths will you bring, and who is in your climate community? You just asked thirty-one people.` }
          ],
          card: "strengths" },
        { label: `Make a "Something I Care About" map`,
          response: [
            { n: `Students pin one place or thing they love on a big map of the Palouse: a fishing spot, a sledding hill, Grandpa's farm.` },
            { s: "mentor", t: `The preface says something you care about is at risk from climate change. Now you know what that is for each kid.` }
          ],
          card: "caremap" },
        { label: `Start with a greenhouse gas pre-check`,
          response: [
            { n: `Clean data, clear misconceptions, good baseline.` },
            { s: "mentor", t: `Solid science. You learned what they know. Tomorrow, learn who they are. Roop would say both matter.` }
          ],
          card: "precheck" }
      ],
      after: [
        /* The cast intro: players click each student card to hear their reply. */
        { intro: true, replies: {
          maya:   `Can we draw in here? I think better when I draw.`,
          diego:  `My family does roofs. In July, a black roof gets hot enough to fry an egg. I checked!`,
          amara:  `I color-code all my notes! And sometimes my inhaler too.`,
          jordan: `My dad says climate change is fake news. I'm on debate, so... prove it?`,
          kai:    `Is this going to be like a game? Because I'm good at games.`
        } }
      ]
    },

    { id: "1.2", quarter: "q1", label: `Quarter 1 · Fall`, title: `Smoke day`, type: "story",
      lines: [
        { n: `Mid-September. The sky is the color of weak tea. The air quality map on your phone is purple. Recess is cancelled. {amara} walks in late, breathing carefully, inhaler in hand.` },
        { s: "amara", t: `*(quietly)* It's fine. It's like this every September now.` },
        { s: "mentor", t: `*(at your door, masked)* The book has a whole action on this: "Protect Your Air." Roop cites a 2021 EPA-funded study: communities of color breathe more fine particle pollution than other communities. And over 90% of kids worldwide breathe air that's dirtier than World Health Organization guidelines. **What do you do with this day?**` }
      ],
      choices: [
        { label: `Turn it into data: set up a classroom air sensor`,
          response: [
            { n: `You order a PurpleAir sensor; the book suggests these for schools because they post air data live to a public map. {amara} builds a color-coded chart of the readings by Friday.` },
            { s: "amara", t: `So I'm not imagining it! It's *right there*!` }
          ],
          heart: "amara", card: "airmonitor" },
        { label: `Build box-fan air filters for families without purifiers`,
          response: [
            { n: `Roop explains how to tape a HEPA filter to a box fan. Your class builds twelve and sends them home with the families who need them most.` },
            { s: "mentor", t: `She writes that healthy air shouldn't be a privilege but a right. You just acted on that.` }
          ],
          badge: "prioritize", card: "boxfan" },
        { label: `Ask: "Who breathes the worst air, and why?"`,
          response: [
            { n: `Students compare air data maps and the EPA findings. The conversation gets real.` },
            { s: "jordan", t: `Wait, so it's not random who gets the bad air?` },
            { s: "mentor", t: `First step of ADAPT: acknowledge the harm.` }
          ],
          badge: "acknowledge", card: "whobreathes" }
      ]
    },

    { id: "1.3", quarter: "q1", label: `Quarter 1 · Fall`, title: `The first lab`, type: "story",
      lines: [
        { n: `October. Your first real lab. Supply budget: $47 and whatever's in the back closet.` },
        { s: "mentor", t: `Roop says to avoid single-action bias, so whatever you pick, it won't be the only thing you do. **Pick a hands-on activity.**` }
      ],
      choices: [
        { label: `Cool roof lab`,
          response: [
            { n: `Shoebox "houses" with black, white, and foil roofs under heat lamps. The book says reflective cool roofs can cut a building's inside temperature by up to 30%.` },
            { s: "kai", t: `OK, the white one actually won.` },
            { s: "amara", t: `It did! I ran it three times.` },
            { s: "diego", t: `I'm telling my dad!` }
          ],
          heart: "diego", card: "coolroof" },
        { label: `Palouse soil in a jar`,
          response: [
            { n: `Students compare farm soil with and without cover crops. Roop notes U.S. soils have lost 50 to 70% of their original carbon, and that cover crops and crop rotation help rebuild it.` },
            { s: "jordan", t: `My dad does cover crops. He says it's for the soil, not the climate.` },
            { s: "mentor", t: `Turns out it's both!` }
          ],
          heart: "jordan", card: "soiljar" },
        { label: `Compost column`,
          response: [
            { n: `Clear bottles of food scraps and leaves. Roop writes that about 40% of U.S. food gets thrown away, and rotting food in landfills makes 16% of U.S. methane. {maya} draws a comic of heroic worms.` }
          ],
          heart: "maya", card: "compost" }
      ],
      after: [
        { n: `End of quarter. {copier} the copier jams mid-report card.` },
        { s: "copier", t: `ERROR 404: WEEKEND NOT FOUND.`, code: true },
        { s: "mentor", t: `Same, {copier}. Same.` }
      ],
      next: `Begin Quarter 2`
    },

    /* ======================= QUARTER 2 ======================= */

    { id: "2.1", quarter: "q2", label: `Quarter 2 · Winter`, title: `Thin snow`, type: "story",
      lines: [
        { n: `January. The sledding hill behind school is more mud than snow. {maya} hands in her bell-ringer: a drawing of the hill, brown and empty, with a single sled.` },
        { s: "maya", t: `It's weird. I miss it, but I'm standing right here. Is that dumb?` },
        { s: "mentor", t: `*(refilling his mug)* Roop has a word for that. *Solastalgia*: "the homesickness you have when you are still at home." She also says 60% of young people surveyed feel very or extremely worried about climate change. So no, not dumb at all.` }
      ],
      choices: [
        { label: `Tell {maya} there's a word for it, and open a class check-in`,
          response: [
            { n: `You share "solastalgia" and run a short feelings circle. Others name what they miss too: fishing trips, a cold Halloween. The book says naming feelings like fear, loss, and anger together helps young people cope.` },
            { s: "maya", t: `I'm glad it's not just me.` }
          ],
          heart: "maya", badge: "acknowledge", card: "feelings" },
        { label: `Turn her drawing into climate stripes`,
          response: [
            { n: `You show the class Ed Hawkins' climate stripes, featured in the book: one colored bar per year from 1850 to 2021, blue to red. {maya} paints a version over her sledding hill. It ends up in the front hallway.` }
          ],
          heart: "maya", card: "stripes" },
        { label: `Start a class snow-and-seasons watch`,
          response: [
            { n: `Students set up a rain-and-snow gauge for CoCoRaHS and log first blooms for the USA National Phenology Network, two community science projects from the book. Great data.` },
            { s: "mentor", t: `Strong science. Check on {maya}, though. She seemed quiet.` }
          ],
          card: "seasons" }
      ],
      after: [
        { s: "mentor", t: `Roop calls winter *the canary in the coal mine* for climate change. She also tells the story of Protect Our Winters, started by a pro snowboarder in 2007 and now 130,000 people strong: going from "I" to "we" makes climate work feel less hopeless.` }
      ]
    },

    { id: "2.2", quarter: "q2", label: `Quarter 2 · Winter`, title: `The blacktop`, type: "story",
      lines: [
        { n: `February. {diego} shows you a video from last summer: his uncle on a roof, shirt soaked, crew hauling water jugs up a ladder.` },
        { s: "diego", t: `That's the job. My mom makes everyone stop at noon when it's bad. Some crews don't, though.` },
        { s: "mentor", t: `Roop has numbers on this. Extreme heat cost almost 1.1 billion work hours worldwide between 2000 and 2018, a lot of it in agriculture. And heat is the number one weather-related cause of death in the U.S. Older adults, kids, people with heart or lung illness, and lower-income communities are most at risk. **How do you use this information?**` }
      ],
      choices: [
        { label: `Have {diego} lead a schoolyard heat map`,
          response: [
            { n: `Infrared thermometers, the blacktop, the field, and the one big maple. The book cites the EPA: shaded surfaces can be 20 to 45°F cooler than unshaded ones. {diego} plans the data collection like a foreman.` },
            { s: "diego", t: `Told you. Shade is everything.` }
          ],
          heart: "diego", card: "heatmap" },
        { label: `Ask: "Who gets shade in our town, and why?"`,
          response: [
            { n: `Students compare tree cover across neighborhoods. You share what the book explains: in many cities racist housing practices left communities of color and low-income neighborhoods hotter, with fewer trees.` },
            { s: "jordan", t: `So it was decided by *somebody*...` }
          ],
          badge: "address", card: "shade" },
        { label: `Write a heat safety plan for the school`,
          response: [
            { n: `Students map cool spaces, set water breaks, and plan check-ins for vulnerable neighbors, following Roop's heat advice (Action 73). The principal adopts it for spring sports.` },
            { s: "kai", t: `I'm so glad I play videogames instead!` }

          ],
          badge: "prioritize", card: "heatplan" }
      ],
      next: `Begin Quarter 3`
    },

    /* ======================= QUARTER 3 ======================= */

    { id: "3.1", quarter: "q3", label: `Quarter 3 · Early spring`, title: `The email`, type: "story",
      lines: [
        { n: `March. An email sits in your inbox, subject line in all caps.` },
        { email: { from: `{dadFull}`, subject: `WHAT IS {jordanUpper} LEARNING?!?!`,
          body: `{jordan} came home saying our farm is "part of the climate problem." We've worked this land for four generations. I'd like to know what's being taught!!!` } },
        { s: "mentor", t: `*(reading over your shoulder)* Deep breath. Roop has two things to say here. One: friends and family are some of the voices people trust most, and climate scientists are some of the least effective messengers. Two: we tend to overestimate how far apart we are from other people. **What will you do?**` }
      ],
      choices: [
        { label: `Call him and start with what you share`,
          response: [
            { n: `You open with the soil. {dad} talks for twenty minutes about cover crops and wet springs. You never say "climate" until he does. Roop says the most important part of a climate conversation is shared values, not facts.` },
            { s: "dad", t: `...Fine. Send me what you're doing in that soil unit.` }
          ],
          heart: "jordan", card: "sharedvalues" },
        { label: `Reply with the polling numbers`,
          response: [
            { n: `You explain politely that 84% of parents support teaching climate change, and so do 78% of registered voters across both parties, per the book. It's accurate. You get no reply.` },
            { s: "mentor", t: `Roop wrote it herself: facts and figures don't always change hearts and minds. People doing things can.` }
          ],
          card: "parentletter" },
        { label: `Assign a climate interview with a family member, letting students lead`,
          response: [
            { n: `Students interview a family member about changes they've seen on the land. Roop describes the "pass-through effect": kids who learn about climate in class raise their parents' concern at home. The book notes daughters influence parents most, especially conservative dads, but {jordan} gives it a run.` },
            { s: "jordan", t: `Dad talked for an hour. He's noticed the springs are weirder.` }
          ],
          heart: "jordan", card: "interview" }
      ]
    },

    { id: "3.2", quarter: "q3", label: `Quarter 3 · Early spring`, title: `Gone viral`, type: "story",
      lines: [
        { n: `A week later. {kai} bursts in holding his phone.` },
        { s: "kai", t: `OK, this video has two million views. It says the climate's always changed, so this is natural and we're good. Is that... true?` },
        { s: "mentor", t: `Roop has two actions on this. One cites a report: up to 1.36 million views of climate misinformation every day on Facebook alone, and only 3.6% fact-checked. The other says to be a savvy consumer of climate information. She points to Carl Sagan's "baloney detection" and a University of Washington course called *Calling Bull*. **How do you approach the video?**` }
      ],
      choices: [
        { label: `Run a "Call Bull" evidence lab on the video`,
          response: [
            { n: `Students check the video's graph, sources, and claims, then do a "bull inventory" of climate claims they see in a week, the exercise from the book.` },
            { s: "kai", t: `The graph in the video cut off the last 100 years. That's sneaky!` }
          ],
          heart: "kai", card: "callbull" },
        { label: `Ask: "Who benefits if we believe this?"`,
          response: [
            { n: `Students research who funds doubt. Roop describes reporting that ExxonMobil knew from its own research in the 1970s about the harm from its products, and that fossil fuel companies promoted personal carbon footprint calculators to shift responsibility onto individuals.` },
            { s: "amara", t: `So it's not just a bad video. Somebody paid for it.` }
          ],
          badge: "demand", card: "behindmessage" },
        { label: `Skip the debate: run the World Climate Simulation`,
          response: [
            { n: `Students role-play UN climate negotiators using C-ROADS, the simulator from the book that has been used from classrooms to the U.S. Congress. {kai}'s team cuts emissions the hard way and watches the temperature line bend.` },
            { s: "kai", t: `OK, I get it now. This is the real boss level!` }
          ],
          heart: "kai", card: "worldclimate" }
      ]
    },

    { id: "3.3", quarter: "q3", label: `Quarter 3 · Early spring`, title: `{copier} breaks`, type: "story",
      reflect: true,  /* this choice is stored and quoted in the ending; it gives no reward */
      lines: [
        { n: `The copier jams. Paper everywhere. You and {mentor} sit on the floor of the copy room, sorting pages.` },
        { s: "copier", t: `ERROR 1.5.93.1: TOO MANY FEELINGS IN TRAY 2.`, code: true },
        { s: "mentor", t: `Can I tell you something? Roop says 55% of teachers aren't covering climate change at all, even though most of them think it matters. The top reason is that they think it's outside their subject. We're *science teachers*. It's the most inside-our-subject thing there is.` },
        { s: "mentor", t: `What's your answer when a colleague says it's *not their thing*?` }
      ],
      choices: [
        { label: `"It's already in our standards: energy, ecosystems, Earth systems, human impact."` },
        { label: `"Our students are already living it. Smoke days, thin snow, heat."` },
        { label: `"Kids asked. That's reason enough."` }
      ],
      after: [
        { s: "mentor", t: `Good answer. Write that down.` },
        { s: "copier", t: `PRINT COMPLETE.`, code: true },
        { s: "mentor", t: `Huh, she has never said that before.` }
      ],
      next: `Begin Quarter 4`
    },

    /* ======================= QUARTER 4 ======================= */

    { id: "4.1", quarter: "q4", label: `Quarter 4 · Spring`, title: `The big project`, type: "story",
      lines: [
        { n: `April. Your class wants to DO something. On the board, {maya} has drawn a world map with six youth climate activists from the book: Xiuhtezcatl Martinez (USA), Greta Thunberg (Sweden), Mitzi Jonelle Tan (Philippines), Helena Gualinga (Ecuador), Nkosilathi Nyathi (Zimbabwe), and Izzy Raj-Seppings (Australia).` },
        { s: "kai", t: `Greta said world leaders have had "thirty years of blah blah blah." So... no blah. What's our project?` },
        { s: "mentor", t: `Roop's Action 86 is about supporting youth climate activism. Your call, {T}. **Which project do you back?**` }
      ],
      choices: [
        { label: `Pitch electric school buses`,
          response: [
            { n: `The book says the U.S. school bus fleet, more than 480,000 buses, is the country's largest mass transit fleet. It tells how residents of Morris, Minnesota, won grant funding for electric buses. Students build a cost-and-air-quality pitch for the district.` }
          ],
          badge: "transform", card: "ebus" },
        { label: `Launch a community science squad`,
          response: [
            { n: `Students post local observations to ISeeChange and keep the CoCoRaHS gauge going, two projects from the book that turn personal observations into real data. {amara} becomes data captain and makes the dashboard.` },
            { s: "amara", t: `Our school is officially on the map. Like, literally!` }
          ],
          heart: "amara", card: "squad" },
        { label: `Write to the school board and local officials`,
          response: [
            { n: `The book says local officials make up 96% of U.S. elected leaders, yet 73% of eligible voters skip local elections. Students write letters asking the district for a climate plan and a timeline.` },
            { s: "jordan", t: `I argued for the other side first. Then I wrote the best letter.` }
          ],
          badge: "demand", card: "letters" }
      ]
    },

    { id: "4.2", quarter: "q4", label: `Quarter 4 · Spring`, title: `Showcase night`, type: "story",
      lines: [
        { n: `May. The gym smells like popcorn. Families crowd around tri-fold boards. {dad} is here, arms folded, but here.` },
        { s: "mentor", t: `One slot left on the program. **Who gets the mic?**` }
      ],
      choices: [
        { label: `Invite local climate experts`,
          response: [
            { n: `Roop suggests looking to local climate science leaders at universities, extension offices, and Tribal natural resources offices. A regional scientist and a Tribal natural resources staff member speak about salmon, water, and the Palouse. Students hear whose knowledge has long been left out of the story.` }
          ],
          badge: "address", card: "localleaders" },
        { label: `Let students present the youth activists`,
          response: [
            { n: `Each team presents one young activist from {maya}'s map. The book notes that in 2020 the UN Secretary-General launched a Youth Advisory Group on Climate Change. A sixth grader in the front row asks how to join.` }
          ],
          badge: "transform", card: "activists" },
        { label: `Ask families what the town needs`,
          response: [
            { n: `You run a listening session. The book says about 600 local governments and many Tribes have climate plans, and community input shapes them. Families name their worries: smoke, heat, water bills. Your students take notes for the city.` }
          ],
          badge: "prioritize", card: "climateplan" }
      ],
      after: [
        { n: `As families file out, {dad} stops at {jordan}'s soil display, picks up a jar, and turns it over in his hands.` },
        { s: "dad", t: `Good soil. *(turns to you.)* Good job there.` }
      ]
    },

    { id: "4.3", quarter: "q4", label: `Quarter 4 · Spring`, title: `The gratitude wall`, type: "story",
      lines: [
        { n: `Last week of school. {mentor} tapes a blank poster to your door.` },
        { s: "mentor", t: `The book's last action is "Celebrate Success and Express Gratitude." Roop's grandmother used to say "embrace an attitude of gratitude." Turns out the research backs her up: people who are thanked for something are more likely to do it again.` },
        { s: "mentor", t: `Students write the notes. You write the first one. **Who's it for?**` }
      ],
      choices: [
        { label: `{diego}'s family roofing crew`,
          response: [
            { n: `"Thank you for working in the heat to keep roofs over our heads, and for teaching {diego} that shade is everything." {diego} reads it twice.` },
            { s: "diego", t: `My mom's going to frame this!` }
          ],
          heart: "diego", card: "gratitude" },
        { label: `The school custodians`,
          response: [
            { n: `"Thank you for keeping our building running, even when the old heating system fights back." Roop notes energy is a typical school's second-highest expense. The custodians tape it up in their office.` }
          ],
          card: "gratitude" },
        { label: `{mentor}`,
          response: [
            { n: `"Thank you for the book, the stapler, and the coffee lectures." {mentor} pretends something is in his eye.` },
            { s: "mentor", t: `Allergies. Climate change, you know. Longer pollen seasons. *(Roop actually says that, Action 74.)*` }
          ],
          card: "gratitude" }
      ],
      after: [
        { s: "copier", t: `THANK YOU.`, code: true },
        { n: `{copier} printed the class photo. Nobody asked her to.` }
      ],
      next: `Go to June`
    }
  ],

  /* ------------------------------------------------------------------
     EPILOGUE
     ------------------------------------------------------------------ */
  epilogue: {
    opening: `The last bell. The room is quiet, posters half down. The hills outside have gone from gold to green and back to gold.`,
    /* closing line per student: "with" if you earned their heart, "without" if not */
    studentLines: {
      maya:   { with: `Leaves you a drawing: the sledding hill, snowy, with climate stripes for a sky. "For next year."`, without: `Waves from the door. "Bye, {T}."` },
      diego:  { with: `"I'm doing the heat map at my mom's job sites this summer. Real data."`, without: `"Have a good summer. Stay in the shade."` },
      amara:  { with: `"I'm keeping the air sensor dashboard running. Someone has to."`, without: `"Thanks for the year."` },
      jordan: { with: `"Dad wants to know if you'll come see the cover crops. He said 'please.'"`, without: `"Still not sure I agree with everything. But good debate."` },
      kai:    { with: `"Best game I played all year. And it wasn't even a game."`, without: `"That simulation was kind of cool, I guess."` }
    },
    /* score = hearts + badges (out of 10). The first ending whose "min" you reach is shown. */
    endings: [
      { min: 8, name: `Old Growth`,
        text: `You know what I saw this year? Kids who knew the science *and* knew it was about them. That's the whole book, really. *(He hands you a fresh copy of the handbook.)* This one's for whoever starts next door in August. Your turn to be the okayest mentor.` },
      { min: 5, name: `Second Growth`,
        text: `Strong first year. You pulled some threads all the way through and left a few for later. That's not failure; Roop would call it avoiding single-action bias. Same time next year?`,
        showMissed: true },
      { min: 0, name: `Seedling`,
        text: `Here's the first thing Roop says, in Action 1: every action matters. You brought climate into your room. Most teachers don't. *(He taps the book.)* Next year, try a different door. There are 100 of them.` }
    ],
    answerLine: `You told me: {answer} Keep saying it.`,
    finalStat: `55% of U.S. teachers aren't teaching climate change, mostly because they believe it's outside their subject. In science, it's our subject.`,
    finalQuestion: `Roop ends her book with a question: **What actions will you take?**`
  },

  /* ------------------------------------------------------------------
     LESSON CARDS — the Teacher Toolkit (28 cards)
     ------------------------------------------------------------------ */
  cards: {
    strengths:     { title: `Climate Strengths Survey`, action: `2`, ngss: `Classroom community`, text: `Students name their strengths and passions and who is in their climate community.` },
    caremap:       { title: `Something I Care About Map`, action: `Preface, 76`, ngss: `MS-ESS3-5`, text: `Students pin a place or tradition they love on a local map, then ask how climate could change it.` },
    precheck:      { title: `Greenhouse Gas Pre-Check`, action: `Overview`, ngss: `MS-ESS3-5`, text: `Quick pre-assessment on greenhouse gases and the "once we emit, we commit" idea.` },
    airmonitor:    { title: `Classroom Air Monitor`, action: `74`, ngss: `MS-ESS3-3`, text: `Install a PurpleAir sensor; graph readings and compare them with the public map.` },
    boxfan:        { title: `Box-Fan Filter Build`, action: `74`, ngss: `MS-ETS1-1, MS-ETS1-2`, text: `Build HEPA box-fan filters; test them and send them home to families who need them.` },
    whobreathes:   { title: `Who Breathes What? Data Dive`, action: `74`, ngss: `MS-ESS3-3`, text: `Compare air data with the 2021 EPA finding on unequal exposure to fine particles.` },
    coolroof:      { title: `Cool Roof Lab`, action: `25`, ngss: `MS-PS3-3`, text: `Test shoebox houses with black, white, and foil roofs under heat lamps.` },
    soiljar:       { title: `Palouse Soil in a Jar`, action: `68`, ngss: `MS-LS2-3`, text: `Compare soil from fields with and without cover crops; model soil carbon.` },
    compost:       { title: `Compost Column`, action: `29, 30`, ngss: `MS-LS2-3`, text: `Build bottle compost columns; track decomposition and discuss food waste and methane.` },
    feelings:      { title: `Climate Feelings Check-In`, action: `76, 92`, ngss: `Classroom community`, text: `Short circle to name climate feelings, including solastalgia, then move to action.` },
    stripes:       { title: `Climate Stripes Art`, action: `77`, ngss: `MS-ESS3-5`, text: `Read Ed Hawkins' climate stripes as data, then make local versions as art.` },
    seasons:       { title: `Snow and Seasons Watch`, action: `61, 80, 87`, ngss: `MS-LS2-4`, text: `Log precipitation for CoCoRaHS and first blooms for the USA National Phenology Network.` },
    heatmap:       { title: `Schoolyard Heat Map`, action: `72`, ngss: `MS-PS3-3, MS-ESS3-3`, text: `Measure surface temperatures in sun and shade with infrared thermometers.` },
    shade:         { title: `Who Gets Shade?`, action: `72`, ngss: `MS-ESS3-3`, text: `Compare tree cover across neighborhoods and discuss how past housing decisions shaped heat.` },
    heatplan:      { title: `School Heat Safety Plan`, action: `73`, ngss: `MS-ESS3-2`, text: `Map cool spaces, water breaks, and check-ins for people most at risk.` },
    sharedvalues:  { title: `Shared Values Conversation Guide`, action: `97`, ngss: `Teacher practice`, text: `Teacher tool: start family conversations from shared values, not facts first.` },
    parentletter:  { title: `Parent Letter`, action: `91`, ngss: `Teacher practice`, text: `Letter explaining the unit, citing parent and voter support for climate education.` },
    interview:     { title: `Family Climate Interview`, action: `92, 97`, ngss: `MS-ESS3-5`, text: `Students interview a family member about changes they have noticed.` },
    callbull:      { title: `Call Bull Evidence Lab`, action: `93, 98`, ngss: `MS-ESS3-5`, text: `Check a viral claim's graph and sources; keep a one-week "bull inventory."` },
    behindmessage: { title: `Who's Behind the Message?`, action: `5, 50`, ngss: `MS-ESS3-4`, text: `Research who funds climate messages; spot greenwashing.` },
    worldclimate:  { title: `World Climate Simulation`, action: `88`, ngss: `MS-ESS3-4, MS-ESS3-5`, text: `Role-play UN negotiations with the C-ROADS simulator.` },
    ebus:          { title: `Electric Bus Pitch`, action: `90`, ngss: `MS-ETS1-2, MS-ESS3-3`, text: `Build a cost and air-quality case for electric school buses.` },
    squad:         { title: `Community Science Squad`, action: `87`, ngss: `MS-ESS3-2`, text: `Post local observations to ISeeChange and keep a CoCoRaHS gauge running.` },
    letters:       { title: `Letter to Local Leaders`, action: `82, 83`, ngss: `MS-ESS3-3`, text: `Evidence-based letters to the school board and local officials.` },
    localleaders:  { title: `Local Climate Leader Visit`, action: `95, 96`, ngss: `MS-ESS3-3`, text: `Host a regional scientist and a Tribal natural resources speaker.` },
    activists:     { title: `Youth Activist Profiles`, action: `86`, ngss: `MS-ESS3-4`, text: `Teams research and present one of the six youth activists in the book.` },
    climateplan:   { title: `Community Climate Plan Check`, action: `84`, ngss: `MS-ESS3-3`, text: `Find the local climate plan, check its progress, and gather family input.` },
    gratitude:     { title: `Climate Gratitude Wall`, action: `100`, ngss: `Classroom community`, text: `Students write thank-you notes to people doing climate work.` }
  },

  standardsKey: `MS-ESS3-2 natural hazards data · MS-ESS3-3 monitoring and reducing a human impact · MS-ESS3-4 population and consumption impacts · MS-ESS3-5 causes of rising global temperatures · MS-PS3-3 thermal energy transfer design · MS-LS2-3 cycling of matter · MS-LS2-4 ecosystem changes and populations · MS-ETS1-1, MS-ETS1-2 engineering design criteria and evaluation`,

  /* ------------------------------------------------------------------
     CREDITS
     ------------------------------------------------------------------ */
  credits: [
    `Based on *The Climate Action Handbook: A Visual Guide to 100 Climate Solutions for Everyone* by Heidi A. Roop, illustrated by Joshua M. Powell (Sasquatch Books, 2023).`,
    `Climate stripes concept by Professor Ed Hawkins, University of Reading, as featured in the book (Action 77).`,
    `Lesson cards, game workflow and writing by Christopher Carroll for MIT 552.`,
    `Logic and implementation by my lovely wife, Javiera. Layout, animation, and art generated with Claude.`,
    `{school}, {mentor}, {copier}, the students, and their families are fictional.`,
    `Every statistic and example comes from the book.`
  ]
};
