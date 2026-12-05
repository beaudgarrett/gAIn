// Critical Thinking exercise data.
// Each problem: { id, type, level, title, prompt, answer, rubric: [{ label, keys }], explanation }
// Types: fermi (16), logic (14), probability (14), thought (12), fallacy (14).

export const PROBLEMS = [
  // ───────────────────────────── FERMI ─────────────────────────────
  { id: "fermi-01", type: "fermi", level: 1,
    title: "Piano tuners in Chicago",
    prompt: "Roughly how many piano tuners work in Chicago? Lay out the chain of assumptions you use, from the size of the city down to one tuner's workload.",
    answer: { kind: "number", value: 200, unit: "piano tuners" },
    rubric: [
      { label: "Starts from the city's population", keys: ["population", "million", "people", "resident"] },
      { label: "Estimates how many households own a piano", keys: ["household", "own", "piano per", "fraction", "1 in"] },
      { label: "Estimates tuning frequency per piano", keys: ["per year", "once a year", "annual", "frequen", "how often"] },
      { label: "Estimates one tuner's capacity", keys: ["per day", "a day", "capacity", "workload", "hours"] },
      { label: "Combines demand and capacity into a final figure", keys: ["divid", "÷", "/", "total", "so about", "therefore"] }
    ],
    explanation: "About 2.7 million people → ~1 million households. If ~1 in 20 has a piano tuned yearly, that is ~50,000 tunings. A tuner doing ~4 a day for ~250 days manages ~1,000 a year, giving on the order of 50–200 tuners. The point is the decomposition, not the exact figure." },

  { id: "fermi-02", type: "fermi", level: 1,
    title: "Heartbeats in a lifetime",
    prompt: "Roughly how many times does a human heart beat over an average lifetime? Show the rate you assume and how you scale it up to a whole life.",
    answer: { kind: "number", value: 3000000000, unit: "heartbeats" },
    rubric: [
      { label: "Assumes a resting heart rate per minute", keys: ["per minute", "a minute", "bpm", "heart rate", "resting", "per second"] },
      { label: "Converts minutes into a day or a year", keys: ["per hour", "per day", "a day", "per year", "a year", "1440", "365", "525"] },
      { label: "Assumes a lifespan", keys: ["lifespan", "lifetime", "life expectancy", "70 years", "75 years", "80 years", "years old"] },
      { label: "Multiplies through to a final figure", keys: ["multipl", "×", "times", "billion", "so about", "total"] }
    ],
    explanation: "Take about 70 beats per minute. A day has 1,440 minutes, so about 100,000 beats a day, or roughly 37 million a year. Over an 80-year life that is 37 million × 80 ≈ 3 billion beats. Faster rates in childhood and during exercise push it up a little, but the answer stays within a few billion: the order of magnitude is robust to the assumptions." },

  { id: "fermi-03", type: "fermi", level: 1,
    title: "Words spoken in a day",
    prompt: "Roughly how many words does a typical adult speak in one day? State how long you think a person actually spends talking and at what pace.",
    answer: { kind: "number", value: 16000, unit: "words" },
    rubric: [
      { label: "Estimates waking hours", keys: ["awake", "waking", "16 hours", "17 hours", "sleep"] },
      { label: "Estimates the share of time spent talking", keys: ["talking", "speaking", "conversation", "fraction", "percent", "%", "hours of"] },
      { label: "Assumes a speaking rate", keys: ["words per minute", "wpm", "per minute", "a minute", "per second", "speaking rate", "pace"] },
      { label: "Multiplies time by rate for a total", keys: ["multipl", "×", "times", "thousand", "so about", "total"] }
    ],
    explanation: "A person is awake about 16 hours. Most of that is silent: listening, working, eating. Suppose about 2 hours of actual speech in total. Conversational speech runs at about 150 words per minute, so 120 minutes × 150 ≈ 18,000 words. Recording studies that sampled people's daily speech found an average near 16,000 words a day, with wide individual variation." },

  { id: "fermi-04", type: "fermi", level: 1,
    title: "Breaths in a year",
    prompt: "Roughly how many breaths does one person take in a year? Start from a breathing rate you can check on yourself and scale it up step by step.",
    answer: { kind: "number", value: 7500000, unit: "breaths" },
    rubric: [
      { label: "Assumes a breathing rate per minute", keys: ["per minute", "a minute", "breathing rate", "every 4 seconds", "every 5 seconds", "seconds per breath", "resting"] },
      { label: "Scales to an hour and a day", keys: ["per hour", "an hour", "per day", "a day", "1440", "24 hours", "60 minutes"] },
      { label: "Scales to a year", keys: ["365", "per year", "a year", "days in"] },
      { label: "States a final figure in millions", keys: ["million", "multipl", "×", "so about", "total", "roughly"] }
    ],
    explanation: "At rest an adult breathes about 12–16 times a minute; take 14. That is 14 × 60 ≈ 840 an hour and 840 × 24 ≈ 20,000 a day. Over 365 days this gives about 7.4 million breaths a year. Exercise raises the rate and sleep lowers it slightly, so anything from 6 to 10 million is a sensible estimate." },

  { id: "fermi-05", type: "fermi", level: 1,
    title: "A lifetime of drinking",
    prompt: "Roughly how many litres of liquid does a person drink over a whole lifetime? Give your daily assumption and show how you scale it up.",
    answer: { kind: "number", value: 60000, unit: "litres" },
    rubric: [
      { label: "Assumes a daily intake", keys: ["per day", "a day", "daily", "litres a", "liters a", "glasses", "cups"] },
      { label: "Scales to a year", keys: ["365", "per year", "a year", "annual"] },
      { label: "Assumes a lifespan", keys: ["lifespan", "lifetime", "life expectancy", "70 years", "75 years", "80 years", "decades"] },
      { label: "Multiplies to a final figure", keys: ["multipl", "×", "times", "thousand", "so about", "total"] }
    ],
    explanation: "An adult drinks about 2 litres a day in water, tea, coffee and other drinks. Over a year that is 2 × 365 ≈ 730 litres. Over an 80-year life it is 730 × 80 ≈ 58,000 litres, so about 60,000 litres, which is roughly the volume of a small backyard swimming pool. Children drink less, but that only trims the total slightly." },

  { id: "fermi-06", type: "fermi", level: 1,
    title: "Hairs on a head",
    prompt: "Roughly how many hairs grow on a typical human head? Estimate it from the area of the scalp and how densely hairs are packed, not from memory.",
    answer: { kind: "number", value: 100000, unit: "hairs" },
    rubric: [
      { label: "Estimates the scalp's area", keys: ["area", "scalp", "cm2", "cm²", "square", "surface", "hemisphere"] },
      { label: "Estimates hair density or spacing", keys: ["density", "per square", "per cm", "spacing", "apart", "per mm", "millimet"] },
      { label: "Multiplies area by density", keys: ["multipl", "×", "times", "area times", "so about", "total"] },
      { label: "Sanity-checks or gives a range", keys: ["range", "between", "order of magnitude", "check", "plausib", "rough", "roughly"] }
    ],
    explanation: "Treat the hairy part of the scalp as half a sphere of radius about 9–10 cm: area 2πr² ≈ 550–600 cm². Hairs sit about 0.7 mm apart, which means about 200 per cm². So 600 × 200 ≈ 120,000 hairs. Counts made by dermatologists give about 100,000 on average, with a range from about 80,000 to 150,000 depending on hair colour and age." },

  { id: "fermi-07", type: "fermi", level: 2,
    title: "Golf balls in a school bus",
    prompt: "Roughly how many golf balls would fit inside a standard full-size school bus? Explain how you estimate both volumes and what you allow for wasted space.",
    answer: { kind: "number", value: 500000, unit: "golf balls" },
    rubric: [
      { label: "Estimates the bus's interior volume", keys: ["bus", "length", "wide", "width", "height", "cubic met", "m3", "m³"] },
      { label: "Estimates one golf ball's size or volume", keys: ["diameter", "radius", "4 cm", "cm3", "cm³", "cubic cent", "ball volume", "volume of a"] },
      { label: "Accounts for packing efficiency of spheres", keys: ["packing", "gaps", "64", "74", "air between", "empty space", "efficien"] },
      { label: "Allows for seats and other obstructions", keys: ["seats", "seat", "engine", "obstruct", "driver", "usable"] },
      { label: "Divides the volumes for a final figure", keys: ["divid", "÷", "/", "so about", "thousand", "total"] }
    ],
    explanation: "A bus interior is about 10 m long, 2.4 m wide and 1.8 m high: about 43 cubic metres, or 43 million cm³. A golf ball is 4.3 cm across, so about 40 cm³. Randomly poured spheres fill about 64% of space, giving 43,000,000 × 0.64 ÷ 40 ≈ 690,000. Seats and fittings take perhaps a quarter of the room, leaving about 500,000 balls." },

  { id: "fermi-08", type: "fermi", level: 2,
    title: "Airliners in the sky",
    prompt: "At a typical moment, roughly how many commercial passenger and cargo flights are in the air worldwide? Reason from flights per day and how long a flight lasts.",
    answer: { kind: "number", value: 10000, unit: "aircraft" },
    rubric: [
      { label: "Estimates the number of flights per day", keys: ["flights per day", "flights a day", "per day", "daily", "departures", "airports"] },
      { label: "Estimates an average flight duration", keys: ["duration", "average flight", "hours long", "2 hours", "two hours", "3 hours", "flight time", "lasts"] },
      { label: "Converts to the number airborne at one instant", keys: ["at any moment", "at once", "simultaneous", "24", "fraction of the day", "at a time", "airborne"] },
      { label: "Cross-checks with another route, such as fleet size or passengers", keys: ["fleet", "passengers", "billion", "cross-check", "check", "another way", "sanity"] }
    ],
    explanation: "Airlines fly about 4.5 billion passengers a year. At about 120 passengers per flight that is about 37 million flights a year, or about 100,000 a day. An average flight lasts about 2 hours, so the share of the day each one is airborne is 2/24. That gives 100,000 × 2 ÷ 24 ≈ 8,000 aloft at once, more at daytime peaks. Tracking sites typically show about 8,000 to 13,000." },

  { id: "fermi-09", type: "fermi", level: 2,
    title: "Babies born today",
    prompt: "Roughly how many babies are born in the world each day? Derive it from the world's population rather than quoting a statistic you remember.",
    answer: { kind: "number", value: 360000, unit: "births per day" },
    rubric: [
      { label: "Starts from world population", keys: ["8 billion", "billion", "world population", "population"] },
      { label: "Uses life expectancy or a birth rate to get births per year", keys: ["life expectancy", "birth rate", "per 1000", "per thousand", "lifespan", "generation", "fertility", "replace"] },
      { label: "Adjusts for a growing or young population", keys: ["growing", "growth", "more births than deaths", "young", "increas", "exceed"] },
      { label: "Divides by 365 to get a daily figure", keys: ["365", "per day", "a day", "divid", "÷", "daily"] }
    ],
    explanation: "With 8 billion people living about 73 years, a stable population would replace about 8,000,000,000 ÷ 73 ≈ 110 million people a year. The population is still growing, so births exceed that: about 130 million a year, a birth rate of about 17 per 1,000. Dividing by 365 gives about 360,000 births a day, which is about four every second." },

  { id: "fermi-10", type: "fermi", level: 2,
    title: "The weight of humanity",
    prompt: "Roughly what is the combined mass of every living human, in tonnes (1 tonne = 1,000 kg)? State the average body mass you use and why.",
    answer: { kind: "number", value: 400000000, unit: "tonnes" },
    rubric: [
      { label: "Starts from world population", keys: ["8 billion", "billion", "world population", "population"] },
      { label: "Chooses an average body mass", keys: ["average", "kg", "kilogram", "weigh", "body mass"] },
      { label: "Accounts for children pulling the average down", keys: ["children", "child", "kids", "babies", "younger", "under 15", "adults"] },
      { label: "Multiplies and converts kilograms to tonnes", keys: ["tonne", "1000", "1,000", "convert", "multipl", "×", "million"] }
    ],
    explanation: "There are about 8 billion people. Adults average about 62 kg worldwide, but about a quarter of people are children, so an all-ages average of about 50 kg is reasonable. 8 billion × 50 kg = 400 billion kg. Dividing by 1,000 gives about 400 million tonnes. Using 60 kg instead gives 480 million tonnes, so the order of magnitude, hundreds of millions of tonnes, is secure." },

  { id: "fermi-11", type: "fermi", level: 2,
    title: "Petrol stations in the USA",
    prompt: "Roughly how many petrol (gas) stations are there in the United States? Build the estimate from the number of vehicles and how often each one refuels.",
    answer: { kind: "number", value: 150000, unit: "stations" },
    rubric: [
      { label: "Estimates the number of vehicles from population", keys: ["population", "330 million", "vehicles", "cars", "per person", "per household"] },
      { label: "Estimates how often a vehicle refuels", keys: ["once a week", "per week", "a week", "fill up", "fill-up", "refuel", "every two weeks", "tank"] },
      { label: "Estimates how many fill-ups one station handles", keys: ["pumps", "pump", "per station", "customers", "per hour", "station serves", "station can"] },
      { label: "Divides demand by station capacity", keys: ["divid", "÷", "/", "so about", "thousand", "total"] }
    ],
    explanation: "About 330 million people own about 280 million vehicles. If each fills up about once a week, that is 40 million fill-ups a day. A typical station with 8 pumps, each serving a car every 10 minutes at busy times but idle much of the day, handles about 300 fill-ups daily. 40,000,000 ÷ 300 ≈ 130,000 stations. Industry counts put the real number near 150,000." },

  { id: "fermi-12", type: "fermi", level: 2,
    title: "America's pizza habit",
    prompt: "Roughly how many whole pizzas are eaten in the United States in a year? Work from how often an average person eats pizza and how much they eat each time.",
    answer: { kind: "number", value: 3000000000, unit: "pizzas" },
    rubric: [
      { label: "Starts from the US population", keys: ["population", "330 million", "million people", "americans", "people"] },
      { label: "Estimates how often a person eats pizza", keys: ["per month", "a month", "per week", "a week", "how often", "times a", "frequen"] },
      { label: "Converts slices or servings into whole pizzas", keys: ["slice", "8 slices", "per pizza", "whole pizza", "serving", "half a pizza", "third of"] },
      { label: "Multiplies up to a yearly national total", keys: ["per year", "a year", "multipl", "×", "billion", "total"] }
    ],
    explanation: "Take 330 million people. Suppose the average person eats pizza about 2–3 times a month, about 2–3 slices each time: about 6 slices a month, or 72 a year. At 8 slices per pizza that is 9 pizzas per person per year. 330 million × 9 ≈ 3 billion pizzas a year, which matches the figure usually quoted by the industry." },

  { id: "fermi-13", type: "fermi", level: 3,
    title: "Atoms in a human body",
    prompt: "Roughly how many atoms make up an adult human body? Use what the body is mostly made of and the idea of a mole (Avogadro's number is about 6 × 10^23).",
    answer: { kind: "number", value: 7e27, unit: "atoms" },
    rubric: [
      { label: "Assumes a body mass", keys: ["70 kg", "kg", "kilogram", "body mass", "grams", "weigh"] },
      { label: "Approximates the body as mostly water", keys: ["water", "h2o", "mostly", "hydrogen", "oxygen"] },
      { label: "Converts mass to moles using molar mass", keys: ["mole", "mol", "18 g", "molar", "atomic mass", "grams per"] },
      { label: "Applies Avogadro's number and atoms per molecule", keys: ["avogadro", "10^23", "6e23", "three atoms", "3 atoms", "atoms per molecule", "x 3", "× 3"] },
      { label: "States a final power of ten", keys: ["10^27", "10^28", "e27", "e28", "octillion", "so about", "total"] }
    ],
    explanation: "Take a 70 kg body and treat it as water. Water has a molar mass of 18 g, so 70,000 g ÷ 18 ≈ 3,900 moles of molecules. Each mole holds 6 × 10^23 molecules, giving about 2.3 × 10^27 molecules. Each water molecule has 3 atoms, so about 7 × 10^27 atoms. A detailed tally by element gives almost exactly the same number, because light atoms dominate the count." },

  { id: "fermi-14", type: "fermi", level: 3,
    title: "Tyre wear per turn",
    prompt: "On average, what thickness of rubber does a car tyre lose in a single revolution? Give the answer in nanometres (1 nm = one billionth of a metre) and show your chain of estimates.",
    answer: { kind: "number", value: 0.3, unit: "nanometres" },
    rubric: [
      { label: "Estimates usable tread depth", keys: ["tread", "depth", "8 mm", "1 cm", "millimet", "worn", "thickness"] },
      { label: "Estimates a tyre's lifetime distance", keys: ["50,000", "60,000", "40,000", "km", "miles", "lifetime", "lasts"] },
      { label: "Estimates circumference and number of revolutions", keys: ["circumference", "revolution", "rotation", "diameter", "2 m", "turns", "pi"] },
      { label: "Divides depth by revolutions and converts units", keys: ["divid", "÷", "/", "per revolution", "nanomet", "nm", "10^-10", "convert"] },
      { label: "Compares the result with atomic size", keys: ["atom", "molecul", "angstrom", "atomic", "layer"] }
    ],
    explanation: "A tyre loses about 8 mm of tread over a life of about 60,000 km. Its circumference is about 2 m, so it turns 60,000,000 m ÷ 2 m = 30 million times. 8 mm ÷ 30 million = 0.008 m ÷ 3 × 10^7 ≈ 2.7 × 10^-10 m, or about 0.3 nm per revolution. That is about the diameter of one atom: on average, each turn of the wheel removes roughly a single atomic layer." },

  { id: "fermi-15", type: "fermi", level: 3,
    title: "Phone charges in a litre of petrol",
    prompt: "How many full smartphone battery charges contain the same energy as one litre of petrol? Estimate both energies yourself and compare them in the same unit.",
    answer: { kind: "number", value: 600, unit: "phone charges" },
    rubric: [
      { label: "Estimates the energy in a litre of petrol", keys: ["mj", "megajoule", "kwh", "energy density", "per litre", "per liter", "joule", "calorie"] },
      { label: "Estimates a phone battery's energy from capacity and voltage", keys: ["mah", "volt", "wh", "watt-hour", "watt hour", "battery capacity", "amp"] },
      { label: "Converts both to a common unit", keys: ["convert", "same unit", "3.6", "3600", "joules", "kwh", "wh"] },
      { label: "Divides to get the ratio", keys: ["divid", "÷", "/", "ratio", "so about", "hundred", "times as"] }
    ],
    explanation: "Petrol holds about 34 MJ per litre. Since 1 kWh = 3.6 MJ, that is about 9.5 kWh, or 9,500 Wh. A phone battery of about 4,000 mAh at about 3.85 V stores 4 Ah × 3.85 V ≈ 15 Wh. So 9,500 ÷ 15 ≈ 600 charges. Chemical fuels are extraordinarily energy-dense: one litre of petrol could recharge a phone daily for well over a year." },

  { id: "fermi-16", type: "fermi", level: 3,
    title: "Cells in the body",
    prompt: "Roughly how many human cells are there in an adult body? Hint: think about which cell type is by far the most numerous, and estimate its count from blood volume.",
    answer: { kind: "number", value: 3e13, unit: "cells" },
    rubric: [
      { label: "Identifies red blood cells as the dominant type by number", keys: ["red blood", "blood cell", "erythrocyte", "most numerous", "majority"] },
      { label: "Uses blood volume", keys: ["5 litres", "5 liters", "blood volume", "litres of blood", "liters of blood", "5 l"] },
      { label: "Uses a cell concentration or cell size", keys: ["per microlit", "per ml", "5 million", "concentration", "micron", "micromet", "cell volume", "cell size"] },
      { label: "Multiplies and adds the remaining cell types", keys: ["multipl", "×", "trillion", "10^13", "other cells", "plus", "total"] }
    ],
    explanation: "By number, most human cells are red blood cells. Blood holds about 5 million of them per microlitre, which is 5 × 10^12 per litre. With 5 litres of blood that is 2.5 × 10^13 red cells. Platelets and all the other, much larger cells (muscle, fat, skin, neurons) add only about another 5 × 10^12. Total: about 3 × 10^13, that is 30 trillion cells, in line with careful published tallies." },

  // ───────────────────────────── LOGIC ─────────────────────────────
  { id: "logic-01", type: "logic", level: 1,
    title: "Four cards (Wason selection task)",
    prompt: "Four cards lie on a table. Each has a letter on one side and a number on the other. You see: A, K, 4, 7. Rule: 'If a card has a vowel on one side, it has an even number on the other.' Which cards must you turn over to test whether the rule is true? Name exactly those cards.",
    answer: { kind: "text", accept: ["a and 7", "a, 7", "a 7", "a & 7", "a7", "7 and a", "7, a", "a + 7", "the a and the 7"] },
    rubric: [
      { label: "Turns the vowel to check for an odd number behind it", keys: ["vowel", "turn a", "flip a", "the a", "behind a", "a must"] },
      { label: "Turns the odd number to check for a vowel behind it", keys: ["odd", "the 7", "turn 7", "flip 7", "behind 7", "7 must"] },
      { label: "Explains why the even card is irrelevant", keys: ["the 4", "even", "doesn't matter", "irrelevant", "converse", "either way", "not required"] },
      { label: "Frames the test as looking for a counterexample", keys: ["falsif", "counterexample", "violat", "break the rule", "disprove", "contrapositive"] }
    ],
    explanation: "A rule 'if P then Q' is broken only by a case of P together with not-Q. So look for a vowel with an odd number. The A (P) could hide an odd number, and the 7 (not-Q) could hide a vowel: both must be turned. The K is irrelevant since the rule says nothing about consonants. The 4 is the tempting mistake: whatever is behind it, the rule survives, because the rule does not say even numbers must have vowels." },

  { id: "logic-02", type: "logic", level: 1,
    title: "We are both knaves",
    prompt: "On an island, knights always tell the truth and knaves always lie. You meet two islanders, A and B. A says: 'We are both knaves.' B says nothing. What is B: a knight or a knave? Explain each step.",
    answer: { kind: "text", accept: ["knight", "a knight", "b is a knight", "the knight", "b knight", "truth-teller"] },
    rubric: [
      { label: "Tests the case where A is a knight", keys: ["if a is a knight", "suppose a is a knight", "a were a knight", "a is truthful", "a tells the truth", "assume a"] },
      { label: "Finds the contradiction: a knight cannot call himself a knave", keys: ["contradict", "impossible", "cannot", "can't", "would be lying", "never say"] },
      { label: "Concludes that A is a knave, so the statement is false", keys: ["a is a knave", "a must be a knave", "a lies", "statement is false", "false statement", "is a lie"] },
      { label: "Uses the false statement to deduce B", keys: ["not both", "at least one", "b must", "so b", "therefore b", "b is a knight"] }
    ],
    explanation: "Suppose A is a knight. Then his statement is true, so he is a knave: a contradiction. So A is a knave and his statement is false. 'We are both knaves' being false means at least one of them is not a knave. Since A is a knave, the one who is not must be B. Therefore B is a knight. Checking: a knave A saying something false is consistent, so the solution is unique." },

  { id: "logic-03", type: "logic", level: 1,
    title: "Bat and ball",
    prompt: "A bat and a ball cost 1.10 in total. The bat costs exactly 1.00 more than the ball. How many cents does the ball cost? Write out the check that your answer satisfies both conditions.",
    answer: { kind: "number", value: 5, tol: 0 },
    rubric: [
      { label: "Rejects the intuitive answer of 10 cents", keys: ["not 10", "10 cents is wrong", "intuitive", "tempting", "first instinct", "would make", "1.20"] },
      { label: "Sets up an equation or two unknowns", keys: ["equation", "x +", "let x", "let the ball", "ball = x", "2x", "algebra"] },
      { label: "Solves for the ball's price", keys: ["0.05", "5 cents", "five cents", "0.10 / 2", "halve", "half of"] },
      { label: "Verifies both conditions", keys: ["1.05", "check", "verify", "adds up", "sum is", "difference"] }
    ],
    explanation: "Let the ball cost x. The bat costs x + 1.00, so x + (x + 1.00) = 1.10, giving 2x = 0.10 and x = 0.05. The ball costs 5 cents and the bat 1.05. Check: 1.05 + 0.05 = 1.10 and 1.05 − 0.05 = 1.00. The intuitive answer of 10 cents fails: the bat would be 1.10 and the total 1.20. The lesson is to verify a fast answer against every condition." },

  { id: "logic-04", type: "logic", level: 1,
    title: "Lily pads",
    prompt: "A patch of lily pads on a lake doubles in area every day. It takes 48 days for the patch to cover the whole lake. On which day did it cover exactly half the lake? Explain why.",
    answer: { kind: "number", value: 47, tol: 0 },
    rubric: [
      { label: "Rejects halving the number of days", keys: ["not 24", "24 is wrong", "tempting", "intuitive", "linear", "not half the time"] },
      { label: "Reasons backwards from the final day", keys: ["backward", "work back", "day before", "previous day", "one day earlier", "reverse"] },
      { label: "Uses the doubling property", keys: ["doubl", "twice", "half the day before", "exponential", "x2", "× 2"] },
      { label: "States and checks the answer", keys: ["47", "day 47", "check", "then doubles", "so on day"] }
    ],
    explanation: "Work backwards. The patch doubles each day, so on the day before it covers the whole lake it must cover half of it. Full coverage is on day 48, so half coverage is on day 47. The tempting answer, day 24, treats the growth as linear. With doubling, on day 24 the patch covers only 1/2^24 of the lake, about one seventeen-millionth: almost all the growth happens at the very end." },

  { id: "logic-05", type: "logic", level: 1,
    title: "Roses that fade",
    prompt: "Consider this argument: 'All roses are flowers. Some flowers fade quickly. Therefore, some roses fade quickly.' Is the argument logically valid or invalid? Answer 'valid' or 'invalid' and justify it.",
    answer: { kind: "text", accept: ["invalid", "not valid", "no", "it is invalid", "does not follow", "non sequitur"] },
    rubric: [
      { label: "Separates validity from the truth of the conclusion", keys: ["valid", "even if true", "happens to be true", "follow", "truth of", "form of the argument"] },
      { label: "Notes that the fading flowers need not include roses", keys: ["need not", "might not", "may not", "could all be", "other flowers", "not roses", "none of them", "no overlap"] },
      { label: "Gives a counterexample or parallel argument", keys: ["counterexample", "for example", "parallel", "same form", "all dogs", "all cats", "imagine", "analog"] },
      { label: "Uses sets or a diagram to show the gap", keys: ["venn", "subset", "set of", "circle", "overlap", "diagram", "inside"] }
    ],
    explanation: "Invalid. The premises say roses are a subset of flowers and that some flowers fade quickly. Those fast-fading flowers could lie entirely outside the roses, so the conclusion does not follow. A parallel argument with the same form makes the flaw obvious: 'All dogs are animals. Some animals are cats. Therefore some dogs are cats.' Validity is about form: a conclusion can be plausible and still not follow." },

  { id: "logic-06", type: "logic", level: 1,
    title: "Three mislabelled boxes",
    prompt: "Three closed boxes are labelled 'Apples', 'Oranges' and 'Mixed'. One holds only apples, one only oranges, one both, but every label is wrong. You may take out a single fruit from one box, without looking inside. From which labelled box should you draw so that you can then label all three correctly?",
    answer: { kind: "text", accept: ["mixed", "the mixed box", "mixed box", "the box labelled mixed", "the box labeled mixed", "box labelled mixed", "box labeled mixed"] },
    rubric: [
      { label: "Uses the fact that every label is wrong", keys: ["every label is wrong", "all labels are wrong", "all wrong", "label is wrong", "mislabel", "cannot be what"] },
      { label: "Sees that the 'Mixed' box must hold a single kind", keys: ["must be pure", "only apples or only oranges", "single kind", "one kind", "can't be mixed", "cannot be mixed", "not mixed"] },
      { label: "Deduces the other two boxes by elimination", keys: ["eliminat", "remaining", "the other two", "then the box", "left over", "must be the"] },
      { label: "Explains why drawing from another box would fail", keys: ["ambiguous", "wouldn't tell", "would not tell", "could be either", "no information", "uncertain", "two possibilities"] }
    ],
    explanation: "Draw from the box labelled 'Mixed'. Its label is wrong, so it holds only one kind of fruit, and one fruit reveals which. Say it is an apple: that box is Apples. The box labelled 'Oranges' is not oranges (wrong label) and not apples (taken), so it is Mixed. The box labelled 'Apples' must then be Oranges. Drawing from either other box could leave you unable to tell a pure box from the mixed one." },

  { id: "logic-07", type: "logic", level: 2,
    title: "Three islanders",
    prompt: "Knights always tell the truth; knaves always lie. Three islanders A, B and C are each a knight or a knave. A says: 'B is a knave.' B says: 'A and C are the same type.' Is C a knight or a knave? Show that your answer holds in every possible case.",
    answer: { kind: "text", accept: ["knave", "a knave", "c is a knave", "the knave", "c knave", "liar"] },
    rubric: [
      { label: "Notes that A and B must be of opposite types", keys: ["opposite", "different type", "one of them", "exactly one", "cannot both", "can't both"] },
      { label: "Works the case where A is a knight", keys: ["if a is a knight", "suppose a is a knight", "case 1", "a is truthful", "a tells the truth", "first case"] },
      { label: "Works the case where A is a knave", keys: ["if a is a knave", "suppose a is a knave", "case 2", "a lies", "a is lying", "second case"] },
      { label: "Observes that both cases give the same result for C", keys: ["either way", "both cases", "in each case", "regardless", "in every case", "same conclusion"] }
    ],
    explanation: "Case 1: A is a knight. Then B is a knave, so B's claim is false: A and C differ, making C a knave. Case 2: A is a knave. Then B is a knight, so B's claim is true: C is the same type as A, a knave. In both cases C is a knave. We cannot tell which of A and B is the knight, but C's type is fixed, so the answer is unique." },

  { id: "logic-08", type: "logic", level: 2,
    title: "Nine coins, one heavy",
    prompt: "You have nine coins that look identical. Eight weigh the same and one is slightly heavier. Using only a two-pan balance scale, what is the smallest number of weighings that is guaranteed to find the heavy coin? Describe the method.",
    answer: { kind: "number", value: 2, tol: 0 },
    rubric: [
      { label: "Splits the coins into three groups of three", keys: ["three groups", "groups of three", "3 groups", "groups of 3", "thirds", "3 vs 3", "three against three"] },
      { label: "Uses the balanced outcome as information", keys: ["balance", "if equal", "level", "set aside", "unweighed", "left out", "third group"] },
      { label: "Repeats the idea on the three remaining coins", keys: ["one against one", "1 vs 1", "one vs one", "second weighing", "remaining three", "repeat"] },
      { label: "Argues that one weighing cannot be enough", keys: ["three outcomes", "3 outcomes", "one weighing", "cannot be done in one", "not enough", "at most three", "3^2", "nine possibilities"] }
    ],
    explanation: "Two. Weigh three coins against three. If one side drops, the heavy coin is among those three; if they balance, it is among the three left out. Then weigh one of those three against another: the heavier pan holds it, or if they balance it is the third. One weighing cannot suffice, because a weighing has only three outcomes and there are nine suspects; two weighings give 3 × 3 = 9 outcomes, exactly enough." },

  { id: "logic-09", type: "logic", level: 2,
    title: "Bridge and torch",
    prompt: "Four people must cross a narrow bridge at night with one torch. At most two can cross at once, and the torch must be carried on every crossing. They take 1, 2, 5 and 10 minutes to cross; a pair moves at the slower person's pace. What is the minimum total time, in minutes, for all four to get across?",
    answer: { kind: "number", value: 17, tol: 0 },
    rubric: [
      { label: "Recognises that someone must bring the torch back", keys: ["return", "bring back", "come back", "goes back", "back with the torch", "carry back"] },
      { label: "Considers the obvious plan of the fastest escorting everyone", keys: ["19", "escort", "fastest shuttles", "fastest takes each", "naive", "obvious"] },
      { label: "Sends the two slowest across together", keys: ["two slowest", "slowest together", "5 and 10 together", "5 and 10 cross", "10 and 5", "pair the slow"] },
      { label: "Lists the sequence of crossings and adds the times", keys: ["2 + 1", "+ 10", "1 and 2 cross", "then", "sum", "adds up", "total"] }
    ],
    explanation: "17 minutes. The obvious plan, with the 1-minute walker escorting each person, costs 2 + 1 + 5 + 1 + 10 = 19. Better: send the two slowest together so the 5 is hidden inside the 10. Sequence: 1 and 2 cross (2), 1 returns (1), 5 and 10 cross (10), 2 returns (2), 1 and 2 cross (2). Total 2 + 1 + 10 + 2 + 2 = 17. Any plan needs five trips, and no arrangement of them beats 17." },

  { id: "logic-10", type: "logic", level: 2,
    title: "One true statement",
    prompt: "Exactly one of four suspects broke the vase, and exactly one of their statements is true. Ana: 'Ben did it.' Ben: 'Dan did it.' Cara: 'I didn't do it.' Dan: 'Ben is lying.' Who broke the vase? Test each suspect in turn.",
    answer: { kind: "text", accept: ["cara", "cara did it", "it was cara", "c"] },
    rubric: [
      { label: "Assumes each suspect guilty in turn", keys: ["suppose", "assume", "if ana", "if ben", "if cara", "if dan", "case"] },
      { label: "Counts the true statements in each case", keys: ["true statements", "statements are true", "two true", "three true", "one true", "count", "how many"] },
      { label: "Notes that Ben's and Dan's statements are tied together", keys: ["ben is lying", "ben and dan", "dan's statement", "exactly one of ben", "opposite", "contradict each other"] },
      { label: "Confirms only one suspect fits the condition", keys: ["only cara", "only case", "unique", "only one that works", "the others fail", "eliminat"] }
    ],
    explanation: "Dan says Ben is lying, so exactly one of Ben and Dan speaks truly, whoever is guilty. That uses up the single true statement, so Ana and Cara must both be false. Cara's 'I didn't do it' being false means Cara did it. Check: Ana false (Ben is innocent), Ben false (Dan is innocent), Cara false, Dan true. Exactly one true statement. Any other culprit makes Cara's statement true as well, giving at least two." },

  { id: "logic-11", type: "logic", level: 2,
    title: "The man in the portrait",
    prompt: "A man points at a portrait of another man and says: 'Brothers and sisters I have none, but that man's father is my father's son.' How is the man in the portrait related to the speaker? Unpack the sentence one phrase at a time.",
    answer: { kind: "text", accept: ["his son", "son", "the speaker's son", "the man's son", "it is his son", "speaker's son", "the son"] },
    rubric: [
      { label: "Uses 'no brothers or sisters' to pin down 'my father's son'", keys: ["no siblings", "only child", "no brothers", "only son", "no other son", "has no brother"] },
      { label: "Substitutes: 'my father's son' means the speaker himself", keys: ["himself", "is me", "the speaker", "myself", "means me", "is the man speaking"] },
      { label: "Rewrites the sentence as 'that man's father is me'", keys: ["that man's father is", "father of the man", "i am the father", "speaker is the father", "is his father", "substitut"] },
      { label: "Rejects the tempting answer that it is the speaker himself", keys: ["not himself", "not a portrait of himself", "not the speaker", "tempting", "common mistake", "not his own"] }
    ],
    explanation: "Take 'my father's son' first. The speaker has no brothers, so his father's only son is the speaker himself. Substituting, the sentence becomes 'that man's father is me'. So the speaker is the father of the man in the portrait: the portrait shows his son. The common wrong answer, 'himself', comes from stopping after the first substitution instead of finishing the sentence." },

  { id: "logic-12", type: "logic", level: 3,
    title: "Cheryl's birthday",
    prompt: "Cheryl's birthday is one of: May 15, 16, 19; June 17, 18; July 14, 16; August 14, 15, 17. She tells Albert only the month and Bernard only the day. Albert: 'I don't know it, but I know Bernard doesn't know either.' Bernard: 'I didn't know at first, but now I do.' Albert: 'Then I know too.' When is the birthday?",
    answer: { kind: "text", accept: ["july 16", "16 july", "july 16th", "16th july", "16th of july", "16 of july", "jul 16", "16 jul"] },
    rubric: [
      { label: "Spots the days that appear only once (18 and 19)", keys: ["18", "19", "unique day", "appears once", "appear only once", "only once"] },
      { label: "Eliminates May and June from Albert's certainty", keys: ["may", "june", "rule out", "eliminat", "cannot be may", "not may"] },
      { label: "Eliminates day 14 because Bernard now knows", keys: ["14", "both july and august", "ambiguous", "still wouldn't know", "would not know", "appears twice"] },
      { label: "Uses Albert's final statement to pick the month with one date left", keys: ["august has two", "two dates in august", "only one left in july", "15 and 17", "one remaining", "single date"] }
    ],
    explanation: "Bernard would know at once only if the day were 18 or 19, which each appear once. Albert is sure Bernard does not know, so his month contains neither: not May, not June. Bernard, hearing this, now knows. That rules out 14, which appears in both July and August, leaving July 16, August 15, August 17. Albert then knows too; if the month were August he could not choose between two dates. So it is July 16." },

  { id: "logic-13", type: "logic", level: 3,
    title: "The hundred lockers",
    prompt: "A corridor has 100 closed lockers numbered 1 to 100. Student 1 toggles every locker (opens it if closed, closes it if open). Student 2 toggles every 2nd locker, student 3 every 3rd, and so on up to student 100. How many lockers are open at the end? Explain which ones and why.",
    answer: { kind: "number", value: 10, tol: 0 },
    rubric: [
      { label: "Links toggles of locker n to the divisors of n", keys: ["divisor", "factor", "divides", "divisible", "multiple of"] },
      { label: "Notes that a locker ends open if toggled an odd number of times", keys: ["odd number", "odd count", "toggled an odd", "odd amount", "even number of times", "parity"] },
      { label: "Observes that divisors pair up except for a square root", keys: ["pair", "square root", "pairs up", "paired", "d and n/d", "repeated factor"] },
      { label: "Concludes that perfect squares stay open and counts them", keys: ["perfect square", "square number", "squares", "1, 4, 9", "10 squared", "up to 100"] }
    ],
    explanation: "Locker n is toggled once by each student whose number divides n, so it ends open exactly when n has an odd number of divisors. Divisors come in pairs d and n/d, which gives an even count, unless d = n/d, that is, n is a perfect square. So only the perfect squares stay open: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. That is 10 lockers." },

  { id: "logic-14", type: "logic", level: 3,
    title: "Three hats in a line",
    prompt: "Three logicians stand in a line: C sees B and A, B sees only A, A sees no one. Each wears a hat drawn from a set of 3 red and 2 blue hats, and all know this. Asked in turn if they know their own hat colour, C says 'No', then B says 'No', then A says 'Yes'. What colour is A's hat, and how does A know?",
    answer: { kind: "text", accept: ["red", "a red hat", "red hat", "a's hat is red", "it is red"] },
    rubric: [
      { label: "Works out what C would have had to see to know", keys: ["two blue", "both blue", "only two blue", "2 blue", "would know red", "c would know"] },
      { label: "Infers from C's 'No' that A and B are not both blue", keys: ["not both blue", "at least one red", "at least one of", "one of a and b is red", "a or b is red"] },
      { label: "Reasons from B's viewpoint: a blue hat on A would settle B's own colour", keys: ["if a were blue", "if a is blue", "if b saw blue", "b would know", "b sees", "b would have known"] },
      { label: "Concludes from B's 'No' that A's hat is red", keys: ["so a is red", "a must be red", "therefore red", "a's hat is red", "a wears red", "hence red"] }
    ],
    explanation: "C sees both others. If C saw two blue hats, C would know their own is red, since there are only two blue. C says no, so A and B are not both blue: at least one is red. B hears this and sees A. If A's hat were blue, B would know their own must be red. B says no, so A's hat is not blue. A, following the same reasoning without seeing anything, concludes that A's hat is red." },

  // ─────────────────────────── PROBABILITY ───────────────────────────
  { id: "prob-01", type: "probability", level: 1,
    title: "Monty Hall",
    prompt: "A prize is behind one of three doors. You pick door 1. The host, who knows where the prize is and always opens an empty door you did not pick, opens door 3. You may now switch to door 2. What is the probability of winning if you switch? Give the probability as a fraction or decimal.",
    answer: { kind: "number", value: 0.6667, tol: 0.01 },
    rubric: [
      { label: "States that the first pick is right with probability 1/3", keys: ["1/3", "one third", "one in three", "one-third", "33"] },
      { label: "Uses the fact that the host knows and never reveals the prize", keys: ["host knows", "knows where", "always opens", "never opens the prize", "not random", "deliberate", "must open"] },
      { label: "Shows switching wins whenever the first pick was wrong", keys: ["first pick was wrong", "initially wrong", "picked a goat", "picked an empty", "2/3", "two thirds", "two-thirds"] },
      { label: "Rejects the 50/50 intuition or enumerates the cases", keys: ["50/50", "fifty", "not 1/2", "three cases", "enumerat", "each case", "list the"] }
    ],
    explanation: "Your first pick is right with probability 1/3 and wrong with probability 2/3. The host's action never changes that: he can always open an empty door. If you were right (1/3), switching loses. If you were wrong (2/3), the host is forced to open the only other empty door, so the remaining door holds the prize and switching wins. P(win by switching) = 2/3 ≈ 0.667. It is not 50/50 because the host's choice is informed." },

  { id: "prob-02", type: "probability", level: 1,
    title: "Five heads in a row",
    prompt: "A fair coin has just landed heads five times in a row. A friend says tails is now 'due'. What is the probability that the next flip is heads? Give the probability as a fraction or decimal, and explain what is wrong with the friend's claim.",
    answer: { kind: "number", value: 0.5, tol: 0.001 },
    rubric: [
      { label: "States that flips are independent", keys: ["independen", "no memory", "doesn't remember", "does not remember", "unaffected", "does not depend"] },
      { label: "Gives the probability as one half", keys: ["1/2", "0.5", "50%", "half", "fifty"] },
      { label: "Names or describes the gambler's fallacy", keys: ["gambler", "fallacy", "due", "balance out", "even out", "overdue"] },
      { label: "Distinguishes the streak's probability from the next flip's", keys: ["1/32", "1/64", "six in a row", "already happened", "streak", "conditional", "given that"] }
    ],
    explanation: "0.5. Coin flips are independent: the coin has no memory, so past results do not change the next one. The friend is committing the gambler's fallacy. It is true that six heads in a row is unlikely beforehand (1/64), but five of them have already happened. Given that, the sequences HHHHHH and HHHHHT are equally likely. The law of large numbers works by diluting streaks over many flips, not by correcting them." },

  { id: "prob-03", type: "probability", level: 1,
    title: "Rolling a seven",
    prompt: "You roll two fair six-sided dice. What is the probability that the two numbers add up to 7? Give the probability as a fraction or decimal, and show how you count the outcomes.",
    answer: { kind: "number", value: 0.1667, tol: 0.005 },
    rubric: [
      { label: "Counts 36 equally likely ordered outcomes", keys: ["36", "6 x 6", "6 × 6", "6*6", "six times six", "equally likely"] },
      { label: "Lists the combinations that sum to 7", keys: ["1 and 6", "1+6", "(1,6)", "3 and 4", "3+4", "2 and 5", "1-6"] },
      { label: "Counts six favourable outcomes, treating order as distinct", keys: ["six ways", "6 ways", "six outcomes", "6 outcomes", "order", "6 favourable", "6 favorable", "six combinations"] },
      { label: "Divides favourable by total", keys: ["6/36", "1/6", "divid", "0.167", "0.1667", "16.7"] }
    ],
    explanation: "Two dice give 6 × 6 = 36 equally likely ordered outcomes. The pairs that sum to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): six outcomes. So P = 6/36 = 1/6 ≈ 0.167. A neat check: whatever the first die shows, exactly one face of the second die completes a 7, so the probability is 1/6. Seven is the most likely total for two dice." },

  { id: "prob-04", type: "probability", level: 1,
    title: "At least one six",
    prompt: "You roll a fair six-sided die four times. What is the probability of getting at least one six? Give the probability as a fraction or decimal. Explain why the answer is not simply 4 × 1/6.",
    answer: { kind: "number", value: 0.5177, tol: 0.005 },
    rubric: [
      { label: "Uses the complement: no six at all", keys: ["complement", "no six", "no sixes", "none", "1 -", "1 −", "one minus"] },
      { label: "Raises 5/6 to the fourth power", keys: ["5/6", "(5/6)^4", "625", "1296", "fourth power", "0.482"] },
      { label: "Explains why adding 4 × 1/6 overcounts", keys: ["overcount", "double count", "more than one six", "not mutually exclusive", "overlap", "4/6", "2/3"] },
      { label: "Computes the final value", keys: ["0.518", "0.5177", "671", "51.8", "52%", "just over half"] }
    ],
    explanation: "Use the complement. P(no six on one roll) = 5/6, so P(no six in four rolls) = (5/6)^4 = 625/1296 ≈ 0.482. Therefore P(at least one six) = 1 − 0.482 = 671/1296 ≈ 0.518. Adding 4 × 1/6 = 0.667 is wrong because the events overlap: outcomes with two or more sixes get counted more than once. (With seven rolls that method would give a 'probability' above 1.)" },

  { id: "prob-05", type: "probability", level: 1,
    title: "Two aces",
    prompt: "You draw two cards, one after the other without replacement, from a well-shuffled standard deck of 52 cards. What is the probability that both are aces? Give the probability as a fraction or decimal and show each step.",
    answer: { kind: "number", value: 0.004525, tol: 0.0005 },
    rubric: [
      { label: "Probability the first card is an ace", keys: ["4/52", "1/13", "four aces", "4 aces", "first card"] },
      { label: "Updates for the second draw without replacement", keys: ["3/51", "three aces left", "3 aces left", "51 cards", "without replacement", "one fewer", "remaining"] },
      { label: "Multiplies the two probabilities", keys: ["multipl", "×", "*", "product", "times"] },
      { label: "Simplifies to the final value", keys: ["1/221", "12/2652", "0.0045", "0.45%", "221"] }
    ],
    explanation: "P(first card is an ace) = 4/52. Given that, 3 aces remain among 51 cards, so P(second is an ace) = 3/51. Multiply: 4/52 × 3/51 = 12/2652 = 1/221 ≈ 0.0045, less than half a percent. The same answer comes from counting hands: there are C(4,2) = 6 pairs of aces among C(52,2) = 1326 possible pairs, and 6/1326 = 1/221." },

  { id: "prob-06", type: "probability", level: 1,
    title: "Two red marbles",
    prompt: "A bag holds 3 red marbles and 2 blue marbles. You take out two marbles at random without putting the first one back. What is the probability that both are red? Give the probability as a fraction or decimal and show your steps.",
    answer: { kind: "number", value: 0.3, tol: 0.005 },
    rubric: [
      { label: "Probability the first marble is red", keys: ["3/5", "0.6", "three out of five", "3 out of 5", "first marble"] },
      { label: "Updates the bag after the first draw", keys: ["2/4", "1/2", "two red left", "2 red left", "four left", "4 left", "without replacement", "remaining"] },
      { label: "Multiplies the conditional probabilities", keys: ["multipl", "×", "*", "product", "times"] },
      { label: "States or cross-checks the result", keys: ["3/10", "0.3", "6/20", "30%", "10 pairs", "3 pairs", "combination"] }
    ],
    explanation: "P(first is red) = 3/5. After removing a red marble, 2 red and 2 blue remain, so P(second is red) = 2/4. Multiply: 3/5 × 2/4 = 6/20 = 3/10 = 0.3. Cross-check by counting pairs: 5 marbles make C(5,2) = 10 equally likely pairs, of which C(3,2) = 3 are red-red, again 3/10. Treating the draws as independent (3/5 × 3/5 = 0.36) would be the mistake." },

  { id: "prob-07", type: "probability", level: 2,
    title: "The positive test",
    prompt: "A disease affects 1% of people. A test detects it in 90% of those who have it, but also gives a false positive in 9% of healthy people. A randomly chosen person tests positive. What is the probability they actually have the disease? Give the probability as a fraction or decimal.",
    answer: { kind: "number", value: 0.0917, tol: 0.01 },
    rubric: [
      { label: "Starts from the base rate of 1%", keys: ["base rate", "prior", "1%", "prevalence", "1 in 100", "10 out of 1000", "10 in 1000"] },
      { label: "Counts true positives", keys: ["true positive", "0.009", "9 of the 10", "9 out of 10", "90% of", "9 sick"] },
      { label: "Counts false positives among the healthy", keys: ["false positive", "0.0891", "89", "9% of", "healthy people"] },
      { label: "Divides true positives by all positives (Bayes)", keys: ["bayes", "all positives", "total positives", "divid", "/", "out of all", "98"] },
      { label: "Notes that the answer is far below the test's 90% accuracy", keys: ["not 90", "much lower", "far lower", "counterintuitive", "surprising", "only about 9", "under 10"] }
    ],
    explanation: "Imagine 1,000 people. 10 have the disease, and 9 of them test positive. 990 are healthy, and 9% of them, about 89, also test positive. So of about 98 positives only 9 are real: 9/98.1 ≈ 0.092. By Bayes: 0.01 × 0.9 ÷ (0.01 × 0.9 + 0.99 × 0.09) = 0.009 ÷ 0.0981. A positive result raises the risk from 1% to about 9%, far below the 90% people expect, because healthy people vastly outnumber the sick." },

  { id: "prob-08", type: "probability", level: 2,
    title: "Shared birthdays",
    prompt: "There are 23 people in a room. Assume 365 equally likely birthdays and no twins. What is the probability that at least two of them share a birthday? Give the probability as a fraction or decimal and explain the method.",
    answer: { kind: "number", value: 0.5073, tol: 0.01 },
    rubric: [
      { label: "Uses the complement: everyone's birthday is different", keys: ["complement", "all different", "no shared", "no match", "nobody shares", "1 -", "1 −", "one minus"] },
      { label: "Builds the product 365/365 × 364/365 × 363/365 …", keys: ["364/365", "363/365", "343", "product", "each new person", "next person"] },
      { label: "Explains the surprise by counting pairs", keys: ["pairs", "253", "23 choose 2", "c(23,2)", "23 × 22", "23*22"] },
      { label: "States that the result is just over one half", keys: ["0.507", "50.7", "just over half", "about half", "0.493", "over 50"] }
    ],
    explanation: "Compute the chance that all 23 birthdays differ. The second person avoids the first with probability 364/365, the third avoids both with 363/365, and so on down to 343/365. The product is about 0.493. So P(at least one shared birthday) = 1 − 0.493 ≈ 0.507. It feels too high because we think of matches with ourselves, but 23 people form 23 × 22 ÷ 2 = 253 pairs, each a chance for a match." },

  { id: "prob-09", type: "probability", level: 2,
    title: "Bertrand's box",
    prompt: "Three boxes each hold two coins: one has two gold, one has two silver, one has one of each. You pick a box at random and take out one coin at random. It is gold. What is the probability that the other coin in the same box is also gold? Give the probability as a fraction or decimal.",
    answer: { kind: "number", value: 0.6667, tol: 0.01 },
    rubric: [
      { label: "Rules out the silver-silver box", keys: ["silver-silver", "two silver", "ss", "rule out", "eliminat", "cannot be the silver"] },
      { label: "Counts coins, not boxes: three gold coins are equally likely", keys: ["three gold coins", "3 gold coins", "each gold coin", "equally likely coin", "which coin", "count coins"] },
      { label: "Notes that two of the three gold coins are in the gold-gold box", keys: ["two of the three", "2 of the 3", "two of them", "gold-gold", "gg", "twice as likely"] },
      { label: "Rejects the tempting answer of 1/2", keys: ["not 1/2", "not 50", "tempting", "intuitive", "seems like 1/2", "not equally likely boxes"] },
      { label: "Gives 2/3, possibly via Bayes' rule", keys: ["2/3", "two thirds", "two-thirds", "0.667", "bayes", "0.67"] }
    ],
    explanation: "The answer is 2/3, not 1/2. There are three gold coins and you are equally likely to have drawn any of them. Two of them sit in the gold-gold box, where the other coin is gold; one sits in the mixed box, where the other is silver. So P = 2/3. By Bayes: P(GG | gold) = (1/3 × 1) ÷ (1/3 × 1 + 1/3 × 1/2 + 1/3 × 0) = (1/3) ÷ (1/2) = 2/3. Seeing gold is twice as likely from the gold-gold box." },

  { id: "prob-10", type: "probability", level: 2,
    title: "Two children",
    prompt: "A family has two children. You learn only that at least one of them is a boy. Assuming boys and girls are equally likely and births are independent, what is the probability that both children are boys? Give the probability as a fraction or decimal.",
    answer: { kind: "number", value: 0.3333, tol: 0.01 },
    rubric: [
      { label: "Lists the four equally likely birth orders", keys: ["bb", "bg", "gb", "gg", "four", "boy-girl", "girl-boy", "sample space"] },
      { label: "Removes the girl-girl case", keys: ["remove gg", "not gg", "rule out", "eliminat", "girl-girl", "three remaining", "three cases"] },
      { label: "Counts one favourable case out of three", keys: ["1/3", "one third", "one in three", "one of the three", "one-third", "0.33"] },
      { label: "Contrasts with knowing which child is the boy (1/2)", keys: ["1/2", "older", "first child", "specific child", "eldest", "which child", "not 50"] }
    ],
    explanation: "Two children give four equally likely cases by birth order: BB, BG, GB, GG. 'At least one is a boy' removes only GG, leaving BB, BG, GB, still equally likely. Only one of the three is two boys, so P = 1/3. Formally, P(BB) ÷ P(at least one boy) = (1/4) ÷ (3/4) = 1/3. If you were told instead that the older child is a boy, the cases would be BB and BG and the answer would be 1/2." },

  { id: "prob-11", type: "probability", level: 2,
    title: "Best of three",
    prompt: "Player A beats player B in any single game with probability 0.6, independently of other games. They play a best-of-three match (first to win two games). What is the probability that A wins the match? Give the probability as a fraction or decimal.",
    answer: { kind: "number", value: 0.648, tol: 0.005 },
    rubric: [
      { label: "Lists the ways A can win: in two games or in three", keys: ["two straight", "2-0", "2-1", "in two games", "in three games", "wins the first two", "ways"] },
      { label: "Computes the 2-0 probability", keys: ["0.36", "0.6^2", "0.6 × 0.6", "0.6*0.6", "0.6 squared", "9/25"] },
      { label: "Computes the 2-1 probability, counting both orders", keys: ["0.288", "0.144", "two orders", "2 ×", "2 x", "wlw", "lww", "loses one of the first two"] },
      { label: "Adds the cases", keys: ["0.648", "add", "sum", "+", "64.8", "81/125"] },
      { label: "Notes that a longer match favours the stronger player", keys: ["favours", "favors", "amplif", "more than 0.6", "higher than 0.6", "stronger player", "advantage grows"] }
    ],
    explanation: "A can win 2-0 or 2-1. P(2-0) = 0.6 × 0.6 = 0.36. For 2-1, A must lose exactly one of the first two games and win the third: the orders are WLW and LWW, each with probability 0.6 × 0.4 × 0.6 = 0.144, total 0.288. Sum: 0.36 + 0.288 = 0.648. Check: B wins with 0.16 + 2 × 0.096 = 0.352, and 0.648 + 0.352 = 1. A longer match amplifies the better player's edge from 0.6 to 0.648." },

  { id: "prob-12", type: "probability", level: 3,
    title: "Which treatment is better?",
    prompt: "Kidney stone trial. Treatment A cured 81 of 87 small stones and 192 of 263 large stones. Treatment B cured 234 of 270 small stones and 55 of 80 large stones. Overall, A cured 273 of 350 and B cured 289 of 350. Which treatment should a patient prefer, A or B? Explain the apparent contradiction.",
    answer: { kind: "text", accept: ["a", "treatment a", "a is better", "prefer a", "option a"] },
    rubric: [
      { label: "Compares cure rates within each stone size", keys: ["93", "87%", "73", "69", "within each", "each group", "small stones", "subgroup"] },
      { label: "Notes that the overall rates point the other way", keys: ["78", "83", "overall", "aggregate", "combined", "pooled", "reverse"] },
      { label: "Identifies stone size as a confounder tied to treatment choice", keys: ["confound", "lurking", "harder cases", "mostly large", "more large", "severity", "unequal", "assigned"] },
      { label: "Names Simpson's paradox", keys: ["simpson", "paradox", "reversal"] },
      { label: "Concludes that the stratified comparison is the one to trust", keys: ["stratif", "trust the subgroup", "like with like", "control for", "adjust", "so a is better", "prefer a"] }
    ],
    explanation: "Prefer A. Within each group A does better: small stones 81/87 = 93% against 234/270 = 87%; large stones 192/263 = 73% against 55/80 = 69%. Yet overall B looks better, 83% against 78%. This is Simpson's paradox. Stone size is a confounder: A was mostly given the hard, large stones (263 of 350), B mostly the easy, small ones, so B's total is flattered by its case mix. Comparing like with like, A wins for every patient." },

  { id: "prob-13", type: "probability", level: 3,
    title: "The broken stick",
    prompt: "A stick is broken at two points chosen independently and uniformly at random along its length, giving three pieces. What is the probability that the three pieces can form a triangle? Give the probability as a fraction or decimal and justify it.",
    answer: { kind: "number", value: 0.25, tol: 0.01 },
    rubric: [
      { label: "States the triangle condition: no piece longer than half the stick", keys: ["triangle inequality", "longer than half", "more than half", "less than half", "exceed", "sum of the other two"] },
      { label: "Finds the chance that one given piece is longer than half", keys: ["both cuts", "both points", "same half", "1/4 each", "1/2 × 1/2", "1/2 * 1/2", "a quarter each"] },
      { label: "Notes that at most one piece can be too long, so the cases add", keys: ["mutually exclusive", "at most one", "only one piece", "cannot both", "disjoint", "3/4", "3 × 1/4"] },
      { label: "Subtracts from 1 or uses a geometric picture", keys: ["1 - 3/4", "1 − 3/4", "1/4", "0.25", "area", "unit square", "simplex", "region"] }
    ],
    explanation: "Three lengths form a triangle exactly when no piece is longer than half the stick. The left piece exceeds half only if both cuts fall in the right half: probability 1/2 × 1/2 = 1/4. By symmetry the right piece exceeds half with probability 1/4, and the middle piece does when the cuts are more than half a stick apart, also 1/4. Two pieces cannot both exceed half, so these add to 3/4. P(triangle) = 1 − 3/4 = 1/4." },

  { id: "prob-14", type: "probability", level: 3,
    title: "Collecting all six toys",
    prompt: "Each cereal box contains one of 6 different toys, each equally likely and independent of other boxes. On average, how many boxes must you buy to collect all 6 toys? Give the expected number as a decimal and show how you build it up.",
    answer: { kind: "number", value: 14.7, tol: 0.1 },
    rubric: [
      { label: "Breaks the collection into stages, one per new toy", keys: ["stage", "step by step", "first toy", "next new", "each new toy", "phase", "once you have"] },
      { label: "Finds the chance of a new toy at each stage", keys: ["5/6", "4/6", "3/6", "2/6", "1/6", "(6-k)/6", "chance of a new"] },
      { label: "Uses expected waiting time = 1/p", keys: ["1/p", "geometric", "expected wait", "on average 6", "reciprocal", "waiting time", "6/5"] },
      { label: "Adds the stages using linearity of expectation", keys: ["6/5", "6/4", "6/3", "linearity", "add", "sum", "harmonic", "2.45"] },
      { label: "Notes that the last toys take the longest", keys: ["last toy", "final toy", "longest", "6 boxes for the last", "gets harder", "slower"] }
    ],
    explanation: "Split the hunt into stages. With k toys already owned, a box holds a new one with probability (6 − k)/6, so the expected wait is 6/(6 − k) boxes. Adding the stages: 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1 = 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 boxes. Equivalently 6 × (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6) = 6 × 2.45. Note how the last toy alone costs 6 boxes on average." },

  // ───────────────────────────── THOUGHT ─────────────────────────────
  { id: "thought-01", type: "thought", level: 1,
    title: "The trolley switch",
    prompt: "A runaway trolley is about to kill five people tied to the track. You stand by a lever that would divert it onto a side track, where it would kill one person instead. No one else can act. Do you pull the lever? Defend your choice and face the best objection to it.",
    answer: null,
    rubric: [
      { label: "States a clear position", keys: ["i would", "i wouldn't", "i would not", "pull the lever", "should pull", "should not", "my answer", "i think"] },
      { label: "Weighs the outcomes: five deaths against one", keys: ["five", "greater good", "consequen", "utilitar", "more lives", "fewer deaths", "outcome"] },
      { label: "Considers the difference between killing and letting die", keys: ["killing", "letting die", "let die", "omission", "doing", "allowing", "responsib", "active"] },
      { label: "Addresses the strongest objection to their own view", keys: ["objection", "however", "on the other hand", "critic", "one might argue", "counterargument", "someone could say"] },
      { label: "Considers rights or using a person as a means", keys: ["right to", "rights", "means", "consent", "dignity", "innocent", "kant", "deontolog"] }
    ],
    explanation: "There is no settled answer. Most people would pull the lever: five deaths are worse than one, and the one death is a side effect, not the means of saving the five. The main objection is that pulling makes you the author of a death that would not otherwise have happened; some hold that killing is worse than letting die, or that the one person has a right not to be sacrificed. A strong answer takes a position, says which principle carries the weight, and tests it against a case where it gives an uncomfortable verdict." },

  { id: "thought-02", type: "thought", level: 1,
    title: "The experience machine",
    prompt: "Scientists offer to plug you into a machine for the rest of your life. It will give you any experiences you choose, indistinguishable from reality, and you will not remember plugging in. Your body floats safely in a tank. Would you plug in? What does your answer show about what makes a life go well?",
    answer: null,
    rubric: [
      { label: "States a clear choice", keys: ["i would", "i wouldn't", "i would not", "plug in", "refuse", "accept", "decline", "my answer"] },
      { label: "Considers whether pleasure or felt experience is all that matters", keys: ["pleasure", "hedon", "happiness", "feel", "experience is all", "from the inside", "subjective"] },
      { label: "Considers the value of reality, real achievement or real relationships", keys: ["real", "reality", "actually do", "achiev", "authentic", "relationship", "truth", "genuine"] },
      { label: "Addresses the strongest objection, such as status quo bias", keys: ["status quo", "bias", "objection", "however", "already in", "on the other hand", "counterargument", "what if we"] },
      { label: "Draws a conclusion about well-being", keys: ["well-being", "wellbeing", "good life", "meaning", "what matters", "value", "worthwhile"] }
    ],
    explanation: "There is no right answer. Nozick designed the case against hedonism: if only how life feels from the inside mattered, plugging in would be obviously right, yet many refuse. They want to actually do things, be a certain kind of person, and stay in contact with reality and real people. The best objection is that the refusal may be status quo bias: told you are already in the machine, many would choose to stay. A strong answer says what, beyond experience, has value, or bites the bullet." },

  { id: "thought-03", type: "thought", level: 1,
    title: "The Ship of Theseus",
    prompt: "Over many years every plank of Theseus's ship is replaced, one at a time, until none of the original wood remains. Someone collects the old planks and rebuilds a ship from them. Which, if either, is the real Ship of Theseus: the repaired one or the rebuilt one? Say what makes a thing the same thing over time.",
    answer: null,
    rubric: [
      { label: "States a position on which ship is the original", keys: ["the repaired", "the rebuilt", "neither", "both", "i think", "my view", "the real ship", "no fact"] },
      { label: "Considers continuity of form and function over time", keys: ["continu", "gradual", "function", "form", "structure", "history", "pattern", "in use"] },
      { label: "Considers sameness of material parts", keys: ["material", "matter", "original planks", "original wood", "parts", "same wood", "composition"] },
      { label: "Applies or tests the criterion on another case", keys: ["cells", "body", "river", "band", "person", "analog", "for example", "team"] },
      { label: "Considers that identity may be conventional or a matter of purpose", keys: ["convention", "depends on", "label", "language", "concept", "practical", "no single answer", "purpose"] }
    ],
    explanation: "There is no agreed answer. One view ties identity to continuity: the repaired ship has an unbroken history of form and use, just as your body remains yours while its cells are replaced. Another ties it to matter: the rebuilt ship has all the original planks. The puzzle is that both criteria seem reasonable but cannot both pick out one ship. A third view says 'the same ship' has no deeper fact behind it and depends on our purposes. A strong answer chooses a criterion and tests it on other cases." },

  { id: "thought-04", type: "thought", level: 1,
    title: "The Ring of Gyges",
    prompt: "You find a ring that makes you invisible whenever you wish. You could steal, spy or harm with no chance of ever being caught or suspected. Would you still act justly? If so, why; if not, what does that say about why people are moral in the first place?",
    answer: null,
    rubric: [
      { label: "States a clear position on what they would do", keys: ["i would", "i wouldn't", "i would not", "still act", "i think", "tempt", "honestly", "my answer"] },
      { label: "Considers fear of punishment and reputation as motives", keys: ["punish", "caught", "reputation", "consequence", "fear", "social contract", "deterren", "getting away"] },
      { label: "Considers that justice may be good in itself or good for one's character", keys: ["character", "conscience", "integrity", "virtue", "in itself", "soul", "kind of person", "intrinsic"] },
      { label: "Considers the harm to victims regardless of detection", keys: ["victim", "harm", "others", "suffer", "still wrong", "hurt", "empathy"] },
      { label: "Addresses the strongest objection to their view", keys: ["objection", "however", "on the other hand", "cynic", "one might argue", "counterargument", "but would"] }
    ],
    explanation: "There is no right answer. In Plato's Republic, Glaucon uses the ring to argue that people are just only from fear of being caught: remove the risk and anyone would take what they want. Socrates replies that injustice damages the person who commits it, so the just life is better even unseen. Others answer that victims are harmed whether or not anyone finds out, so the reasons against stealing never depended on detection. A strong answer says honestly what would move you and why." },

  { id: "thought-05", type: "thought", level: 1,
    title: "The drowning child",
    prompt: "Walking past a shallow pond, you see a small child drowning. You can easily wade in and save her, but it will ruin your expensive shoes. Nearly everyone says you must. A charity can save a distant child's life for about the same cost. Are you equally obliged to donate? Explain what, if anything, differs.",
    answer: null,
    rubric: [
      { label: "States a clear position on the obligation to donate", keys: ["i think", "obliged", "obligat", "we should", "not equally", "equally", "my view", "duty"] },
      { label: "Examines whether distance matters morally", keys: ["distance", "far away", "proximity", "nearby", "in front of", "distant", "geograph"] },
      { label: "Considers the presence of other potential helpers", keys: ["others could", "other people", "only one", "bystander", "many people", "fair share", "everyone else", "governments"] },
      { label: "Considers how demanding the principle becomes", keys: ["demanding", "how much", "limit", "everything", "sacrifice", "where does it stop", "endless", "too much"] },
      { label: "Considers uncertainty about whether aid works", keys: ["uncertain", "effective", "evidence", "corrupt", "whether the money", "guarantee", "direct", "trust"] }
    ],
    explanation: "There is no settled answer. Singer argues that if you can prevent something very bad at small cost to yourself, you ought to, and that distance and the number of other possible helpers are morally irrelevant. So the two cases are alike. Objections: the pond rescue is certain and direct while aid is uncertain; you are one of millions who could help; and the principle seems to demand giving until it hurts. A strong answer names the difference it relies on and argues that it matters morally, or accepts the conclusion." },

  { id: "thought-06", type: "thought", level: 2,
    title: "The footbridge",
    prompt: "A runaway trolley will kill five people. You are on a footbridge above the track next to a very large stranger. The only way to stop the trolley is to push him onto the track; his body would stop it, he would die, and the five would live. Should you push? If your answer differs from the lever case, say what the difference is.",
    answer: null,
    rubric: [
      { label: "States a clear position on pushing", keys: ["i would", "i wouldn't", "i would not", "should push", "should not push", "shouldn't push", "my answer", "i think"] },
      { label: "Compares with the lever case and notes the numbers are the same", keys: ["lever", "switch case", "same numbers", "five for one", "first case", "both cases", "five versus one"] },
      { label: "Distinguishes using a person as a means from a side effect", keys: ["means", "side effect", "double effect", "intend", "foreseen", "use him", "using a person", "instrument"] },
      { label: "Considers the role of physical contact and emotional response", keys: ["personal", "physical", "hands", "emotion", "gut", "intuition", "up close", "psycholog"] },
      { label: "Addresses the strongest objection to their view", keys: ["objection", "however", "on the other hand", "inconsisten", "one might argue", "counterargument", "utilitarian would"] }
    ],
    explanation: "There is no settled answer, but the case exists to test consistency. The numbers match the lever case, yet most people refuse to push. One explanation is the doctrine of double effect: with the lever the death is a foreseen side effect, here the man's death is the means used to save the five. Another is that the difference is psychological: pushing is up close and personal, which triggers revulsion but may not be morally relevant. A strong answer either defends a real moral distinction or accepts the same verdict in both cases." },

  { id: "thought-07", type: "thought", level: 2,
    title: "The veil of ignorance",
    prompt: "You must choose the rules for a society you will live in, but from behind a veil: you do not know whether you will be rich or poor, healthy or ill, talented or not, or which group you will belong to. What rules about wealth and opportunity would you choose, and is this a fair way to decide what justice requires?",
    answer: null,
    rubric: [
      { label: "States which principles they would choose", keys: ["i would choose", "i would want", "safety net", "minimum", "equal", "redistribut", "basic", "my rules"] },
      { label: "Reasons about risk: protecting the worst-off or maximising the average", keys: ["worst off", "worst-off", "maximin", "risk", "average", "gamble", "bottom", "least advantaged"] },
      { label: "Considers incentives and the size of the total pie", keys: ["incentive", "reward", "effort", "productiv", "growth", "inequality that", "motivat", "merit"] },
      { label: "Evaluates whether the veil is a fair test of justice", keys: ["impartial", "fair", "bias", "self-interest", "unbiased", "neutral", "luck", "arbitrary"] },
      { label: "Addresses an objection, such as desert or risk-taking", keys: ["objection", "however", "desert", "deserve", "earned", "libertarian", "nozick", "on the other hand"] }
    ],
    explanation: "There is no right answer. Rawls argued that behind the veil you would secure equal basic liberties and allow inequalities only when they improve the position of the worst-off, because you might be among them. Harsanyi replied that a rational chooser would maximise average welfare and accept some risk. Others object that the veil strips away what people deserve through effort, or that justice concerns how holdings arose, not their pattern. A strong answer states its rules, its attitude to risk, and whether impartiality captures fairness." },

  { id: "thought-08", type: "thought", level: 2,
    title: "The Chinese room",
    prompt: "A man who knows no Chinese sits in a room with a huge rulebook. Chinese questions come in; he follows the rules to match symbols and passes out replies so good that people outside think a fluent speaker is inside. Does anyone or anything in this setup understand Chinese? What does your answer imply for computers?",
    answer: null,
    rubric: [
      { label: "States a position on whether there is understanding", keys: ["i think", "no understanding", "does understand", "does not understand", "doesn't understand", "my view", "nothing understands", "the system understands"] },
      { label: "Distinguishes manipulating symbols from grasping meaning", keys: ["syntax", "semantic", "meaning", "symbol", "manipulat", "rules", "comprehen"] },
      { label: "Considers the systems reply: the whole room understands", keys: ["system", "whole room", "as a whole", "the room itself", "combination", "part of", "rulebook plus"] },
      { label: "Considers behaviour as the test of understanding", keys: ["behav", "turing", "test", "indistinguishable", "from the outside", "functional", "how would we know"] },
      { label: "Draws the implication for machines or for human brains", keys: ["computer", "machine", "program", "brain", "neuron", "artificial", "ai"] }
    ],
    explanation: "There is no settled answer. Searle argues that the man only shuffles symbols by their shapes, so he understands nothing, and since a computer does only that, running a program can never be enough for understanding: syntax is not semantics. The best-known reply is that the man is merely a part; the whole system of man plus rulebook understands. Others ask how we know that neurons, which also follow blind rules, do any better. A strong answer says what understanding requires and whether behaviour could ever be evidence of it." },

  { id: "thought-09", type: "thought", level: 2,
    title: "The teletransporter",
    prompt: "A machine scans your body, destroying it, and sends the data to Mars, where an exact copy is built from new atoms. The copy has all your memories and character and feels like you. Would you use it to travel? Is the person on Mars you, and would it matter if the original were not destroyed?",
    answer: null,
    rubric: [
      { label: "States whether they would step in", keys: ["i would", "i wouldn't", "i would not", "step in", "use it", "refuse", "my answer", "i think"] },
      { label: "Considers psychological continuity: memories and character", keys: ["memor", "psycholog", "personality", "character", "continu", "mind", "pattern"] },
      { label: "Considers bodily or physical continuity", keys: ["body", "atoms", "physical", "same brain", "original body", "destroy", "matter"] },
      { label: "Uses the duplication case, where the original survives", keys: ["two of", "duplicate", "both exist", "original surviv", "not destroyed", "copy and", "branch", "which one"] },
      { label: "Considers whether identity or survival is what really matters", keys: ["what matters", "survival", "identity", "death", "die", "parfit", "same person"] }
    ],
    explanation: "There is no settled answer. If personal identity consists in psychological continuity, the person on Mars is you and the trip is just fast travel. If it needs the same body or brain, you die and a replica takes your place. The duplication variant sharpens this: if the original is not destroyed, two people have equal claim, and both cannot be you. Parfit concluded that identity is not what matters; continuity of mind is, and ordinary survival is not deeply different. A strong answer picks a criterion and faces the duplicate." },

  { id: "thought-10", type: "thought", level: 3,
    title: "Newcomb's problem",
    prompt: "A near-perfect predictor has prepared two boxes. Box A visibly holds 1,000. Box B is opaque: it holds 1,000,000 if the predictor foresaw you taking only B, and nothing if it foresaw you taking both. The boxes are already filled. Do you take only box B, or both? Justify your choice against the opposing argument.",
    answer: null,
    rubric: [
      { label: "States a clear choice: one box or two", keys: ["one box", "one-box", "only b", "both boxes", "two box", "two-box", "i would take", "i take"] },
      { label: "Presents the dominance argument: the contents are already fixed", keys: ["dominan", "already", "fixed", "can't change", "cannot change", "either way", "extra 1,000", "causal"] },
      { label: "Presents the expected-value argument from the predictor's accuracy", keys: ["expected", "accura", "predict", "evidence", "almost always", "correlat", "one-boxers are rich", "probability"] },
      { label: "Explains why the two principles conflict here", keys: ["conflict", "tension", "paradox", "both arguments", "two principles", "clash", "each seems"] },
      { label: "Considers free will, backward causation or being a certain kind of agent", keys: ["free will", "determin", "backward", "retrocaus", "kind of person", "disposition", "commit", "decision procedure"] }
    ],
    explanation: "There is no agreed answer. Two-boxers use dominance: the money is already in place, and whatever box B holds, taking both gets you 1,000 more. One-boxers use expected value: given the predictor's record, those who take only B almost always leave with a million and two-boxers with a thousand. The principles normally agree; here they split because your choice is evidence about the contents without causing them. A strong answer states which principle wins and why the other misleads, perhaps in terms of what kind of agent it pays to be." },

  { id: "thought-11", type: "thought", level: 3,
    title: "Mary's room",
    prompt: "Mary is a brilliant scientist who has lived her whole life in a black-and-white room. From books she has learned every physical fact about colour: light, eyes and the brain. One day she walks outside and sees a red rose for the first time. Does she learn anything new? What follows about whether the mind is purely physical?",
    answer: null,
    rubric: [
      { label: "States whether Mary learns something new", keys: ["she learns", "learns something", "nothing new", "does learn", "does not learn", "doesn't learn", "i think", "my view"] },
      { label: "Distinguishes knowing facts from knowing what an experience is like", keys: ["what it is like", "what it's like", "qualia", "subjective", "experience of red", "first-person", "feel of"] },
      { label: "Considers the ability or acquaintance reply: a new skill, not a new fact", keys: ["ability", "skill", "know-how", "know how", "recogni", "imagine", "acquaint", "new way of knowing"] },
      { label: "Considers whether complete physical knowledge is even conceivable", keys: ["all the physical", "complete knowledge", "every physical fact", "could she really", "impossible to know", "conceiv", "premise"] },
      { label: "Draws a conclusion about physicalism", keys: ["physicalis", "materialis", "dualis", "non-physical", "purely physical", "consciousness", "brain state"] }
    ],
    explanation: "There is no settled answer. Jackson's argument: Mary knows every physical fact, yet seems to learn what red looks like, so there are facts that are not physical and physicalism is false. Replies: she gains an ability to recognise and imagine red, not a new fact; or she learns an old fact in a new, first-person way; or, with truly complete physical knowledge, she would not be surprised at all. Jackson himself later rejected his conclusion. A strong answer says exactly what kind of thing Mary gains and why that does or does not threaten physicalism." },

  { id: "thought-12", type: "thought", level: 3,
    title: "The repugnant conclusion",
    prompt: "World A holds 10 billion people who all have wonderful lives. World Z holds a vastly larger population whose lives are each barely worth living, but whose total happiness adds up to more than in A. Is Z better than A? If not, say which step in 'more total happiness is better' you reject.",
    answer: null,
    rubric: [
      { label: "States a position on whether Z is better", keys: ["z is better", "z is not better", "a is better", "i reject", "i accept", "i think", "my view", "not better"] },
      { label: "Considers the total view: adding up happiness", keys: ["total", "sum", "add up", "aggregate", "utilitar", "more happiness overall"] },
      { label: "Considers the average view or quality of life, and its own problems", keys: ["average", "quality of life", "per person", "quality over quantity", "each life", "flourish"] },
      { label: "Considers whether creating happy people is good, or only making people happy", keys: ["creating", "bring into existence", "non-existen", "potential people", "making people happy", "making happy people", "future people", "unborn"] },
      { label: "Faces the cost of their view, such as the step-by-step argument", keys: ["step by step", "each step", "mere addition", "bite the bullet", "implausible", "cost of", "objection", "however"] }
    ],
    explanation: "There is no agreed answer. Parfit showed that if adding happy lives always improves a world, a chain of small, seemingly harmless steps leads from A to Z, which he found repugnant. Escapes all have costs. The average view implies that adding good lives can make things worse, and that one blissful person beats billions. Saying we should make people happy, not make happy people, struggles with our duties to future generations. Some accept Z, blaming our intuition's poor grasp of large numbers. A strong answer names the step it rejects and its cost." },

  // ───────────────────────────── FALLACY ─────────────────────────────
  { id: "fallacy-01", type: "fallacy", level: 1,
    title: "The lucky jersey",
    prompt: "'Every time I wear my blue jersey to watch the match, our team wins. Last week I wore a different shirt and we lost. From now on I am wearing the blue jersey, because it clearly makes the team win.' What flaw in reasoning is at work here? Name it and explain why the argument fails.",
    answer: { kind: "text", accept: ["post hoc", "post hoc ergo propter hoc", "false cause", "correlation causation", "correlation is not causation", "correlation not causation", "questionable cause", "correlation vs causation", "superstition", "illusory correlation"] },
    rubric: [
      { label: "Says that two things happening together does not show one causes the other", keys: ["correlation", "coinciden", "happen together", "does not mean", "doesn't mean", "caus"] },
      { label: "Notes there is no plausible mechanism linking jersey and result", keys: ["mechanism", "no way", "cannot affect", "can't affect", "no connection", "no link", "influence"] },
      { label: "Offers an alternative explanation such as chance or selective memory", keys: ["chance", "luck", "random", "selective", "remember", "small sample", "few games"] },
      { label: "Says what evidence would be needed", keys: ["test", "experiment", "more games", "track", "record", "control", "larger sample"] }
    ],
    explanation: "This is post hoc ergo propter hoc, the false cause fallacy: because wins followed wearing the jersey, the jersey is taken to cause them. A handful of coincidences proves nothing: there is no mechanism by which a spectator's shirt could affect the game, a small number of matches can line up by chance, and memory keeps the hits and forgets the misses. Showing causation would need a mechanism or a fair test across many games." },

  { id: "fallacy-02", type: "fallacy", level: 1,
    title: "The bike lane debate",
    prompt: "Councillor Reyes: 'We should convert one car lane on Main Street into a bike lane.' Councillor Dunn: 'So you want to ban cars from the city centre and force pensioners to cycle to the shops in the rain? That is absurd.' What flaw in reasoning does Dunn commit? Name it and explain.",
    answer: { kind: "text", accept: ["straw man", "strawman", "straw man fallacy", "strawman fallacy", "straw-man", "misrepresentation"] },
    rubric: [
      { label: "Notes that Dunn attacks a position Reyes never took", keys: ["never said", "did not say", "didn't say", "not what", "misrepresent", "distort", "different claim"] },
      { label: "Contrasts the actual proposal with the exaggerated version", keys: ["one lane", "exaggerat", "extreme", "ban cars", "actual proposal", "original claim", "caricature"] },
      { label: "Explains that refuting the distorted version leaves the real proposal untouched", keys: ["real argument", "actual argument", "unaddressed", "doesn't address", "does not address", "untouched", "easier to attack", "irrelevant"] },
      { label: "Says what a fair response would look like", keys: ["should address", "instead", "fair response", "engage with", "traffic", "evidence", "the merits"] }
    ],
    explanation: "This is a straw man. Reyes proposed converting one lane on one street. Dunn replaces that with a far more extreme claim, banning cars and forcing pensioners to cycle, and attacks the replacement because it is easier to knock down. Refuting a position nobody holds says nothing about the real proposal. A fair reply would engage with the actual plan: its effect on traffic, safety, cost and local shops." },

  { id: "fallacy-03", type: "fallacy", level: 1,
    title: "The budget analyst",
    prompt: "'You can safely ignore Marco's analysis of the company budget. He never finished university, he has been divorced twice, and frankly he dresses like a teenager.' What flaw in reasoning is at work in this passage? Name it and explain why the argument fails.",
    answer: { kind: "text", accept: ["ad hominem", "ad hominem fallacy", "personal attack", "attacking the person", "attack on the person", "argumentum ad hominem", "poisoning the well", "abusive ad hominem"] },
    rubric: [
      { label: "Notes that the speaker attacks Marco, not his analysis", keys: ["attack", "the person", "personal", "character", "about marco", "not the argument", "not his analysis"] },
      { label: "Points out that the personal facts are irrelevant to the budget figures", keys: ["irrelevan", "nothing to do", "unrelated", "has no bearing", "doesn't affect", "does not affect", "beside the point"] },
      { label: "States that a claim stands or falls on its evidence", keys: ["evidence", "the numbers", "on its merits", "the analysis itself", "check the", "reasoning", "data"] },
      { label: "Distinguishes cases where a person's traits would be relevant", keys: ["relevant if", "would matter", "conflict of interest", "expertise", "credib", "track record", "unless"] }
    ],
    explanation: "This is an ad hominem: it attacks the person in place of the argument. Marco's degree, marriages and clothes have no bearing on whether his budget figures are right. An analysis stands or falls on its data and reasoning, which the speaker never touches. Personal facts matter only when they bear on reliability, such as a record of errors or a conflict of interest, and even then the remedy is to check the work, not to dismiss it unseen." },

  { id: "fallacy-04", type: "fallacy", level: 1,
    title: "The unfinished project",
    prompt: "'We have already spent 4 million and three years on this software. I know it still does not work and a ready-made product would now be cheaper and better, but if we stop, all that money and effort will have been wasted. We have to keep going.' What flaw in reasoning is at work? Name it and explain.",
    answer: { kind: "text", accept: ["sunk cost", "sunk cost fallacy", "sunk-cost fallacy", "sunk costs", "sunk-cost", "concorde fallacy", "escalation of commitment", "throwing good money after bad"] },
    rubric: [
      { label: "Notes that the money already spent cannot be recovered either way", keys: ["already spent", "cannot be recovered", "can't get", "gone", "past", "unrecoverable", "sunk"] },
      { label: "Says the decision should compare future costs and benefits only", keys: ["future", "from now", "going forward", "remaining cost", "from here", "forward-looking", "marginal"] },
      { label: "Points out that the cheaper, better alternative is the rational choice", keys: ["alternative", "ready-made", "cheaper", "better option", "switch", "opportunity cost", "off-the-shelf"] },
      { label: "Explains the psychological pull: loss aversion or not wanting to admit a mistake", keys: ["loss aversion", "admit", "waste", "commitment", "regret", "pride", "feel"] }
    ],
    explanation: "This is the sunk cost fallacy. The 4 million and three years are gone whatever is decided next, so they should not count. The only relevant question is which option gives the best result from here on, and the speaker concedes that the ready-made product is cheaper and better. Continuing does not rescue the past spending; it adds new waste to it. The pull comes from loss aversion and reluctance to admit a mistake." },

  { id: "fallacy-05", type: "fallacy", level: 1,
    title: "Ten million customers",
    prompt: "'Over ten million people have already switched to the SlimFast Tea diet. That many people cannot be wrong, so the diet obviously works, and you should start it too.' What flaw in reasoning is at work in this advertisement? Name it and explain why the argument fails.",
    answer: { kind: "text", accept: ["bandwagon", "bandwagon fallacy", "appeal to popularity", "ad populum", "argumentum ad populum", "appeal to the majority", "appeal to the masses", "appeal to the people", "bandwagon effect", "social proof"] },
    rubric: [
      { label: "Notes that popularity is offered as the proof", keys: ["popular", "many people", "everyone", "number of people", "majority", "crowd", "ten million"] },
      { label: "States that widespread belief does not make a claim true", keys: ["doesn't make it true", "does not make it true", "not evidence", "can be wrong", "doesn't prove", "does not prove", "truth"] },
      { label: "Gives a reason or example of crowds being wrong", keys: ["for example", "fad", "marketing", "history", "used to believe", "advertis", "trend"] },
      { label: "Says what real evidence would be", keys: ["trial", "study", "studies", "evidence", "data", "results", "controlled"] }
    ],
    explanation: "This is the bandwagon fallacy, or appeal to popularity (argumentum ad populum). The only support offered is the number of buyers, but how many people do something does not show that it works: people follow fads, advertising and one another. Millions have used remedies that turned out to be useless. Whether the diet works is settled by evidence such as controlled trials measuring weight loss, not by sales figures." },

  { id: "fallacy-06", type: "fallacy", level: 1,
    title: "With us or against us",
    prompt: "'Either we approve the new surveillance law exactly as written, or we let criminals do whatever they like. Nobody wants criminals running free, so we must pass the law.' What flaw in reasoning is at work here? Name it and explain why the argument fails.",
    answer: { kind: "text", accept: ["false dilemma", "false dichotomy", "either/or", "either-or", "either or", "either-or fallacy", "black-and-white thinking", "black and white thinking", "false choice", "excluded middle", "bifurcation"] },
    rubric: [
      { label: "Notes that only two options are presented", keys: ["only two", "two options", "two choices", "either", "binary", "black and white", "black-and-white"] },
      { label: "Points out other options that exist", keys: ["other option", "alternative", "third", "amend", "middle ground", "different law", "modif", "in between"] },
      { label: "Notes that rejecting one extreme does not prove the other", keys: ["does not follow", "doesn't follow", "doesn't mean", "does not mean", "rejecting", "not the only", "false premise"] },
      { label: "Observes that the framing pressures people by making the alternative frightening", keys: ["fear", "pressure", "framing", "frame", "scare", "manipulat", "emotion"] }
    ],
    explanation: "This is a false dilemma, also called a false dichotomy. The argument pretends there are only two options, this exact law or lawlessness, and makes one of them unacceptable. In reality there are many others: an amended law with safeguards, different policing measures, or better use of existing powers. Since the 'either/or' premise is false, rejecting lawlessness does nothing to establish that this particular law should pass." },

  { id: "fallacy-07", type: "fallacy", level: 2,
    title: "Dropout billionaires",
    prompt: "'Look at the founders of the biggest technology companies: several famously dropped out of university. That shows that dropping out is a great route to success, so ambitious students should leave and start companies.' What flaw in reasoning or cognitive bias is at work? Name it and explain.",
    answer: { kind: "text", accept: ["survivorship bias", "survivor bias", "survivorship", "survival bias", "selection bias", "survivorship fallacy", "cherry picking"] },
    rubric: [
      { label: "Notes that only the successes are being looked at", keys: ["only the success", "only the winners", "only see", "successful ones", "famous", "visible", "the ones who made it"] },
      { label: "Points to the unseen dropouts who failed", keys: ["failed", "failures", "never hear", "don't hear", "invisible", "unseen", "most dropouts", "the rest"] },
      { label: "Asks for the right comparison: success rates of dropouts versus graduates", keys: ["success rate", "proportion", "compare", "base rate", "percentage", "out of all", "denominator", "graduates"] },
      { label: "Notes that the founders differed in other ways", keys: ["already", "talent", "connections", "privilege", "other factors", "had an offer", "confound", "exceptional"] }
    ],
    explanation: "This is survivorship bias. The argument looks only at the few dropouts who became famous and ignores the far larger number who dropped out and did not succeed, because they are invisible. The relevant evidence is the success rate among all dropouts compared with graduates, and on average graduates do better. The famous founders were also unusual in other ways: skills, timing, connections and a venture already under way when they left." },

  { id: "fallacy-08", type: "fallacy", level: 2,
    title: "The crossed-out price",
    prompt: "A jacket's tag shows a crossed-out 'was 400' above 'now 180'. A shopper who had planned to spend about 100 thinks: 'That is 220 off, an incredible bargain,' and buys it. An identical unbranded jacket sells elsewhere for 120. What cognitive bias is the shop exploiting? Name it and explain how it works.",
    answer: { kind: "text", accept: ["anchoring", "anchoring bias", "anchoring effect", "anchor", "anchoring and adjustment", "anchoring heuristic", "price anchoring"] },
    rubric: [
      { label: "Identifies the 400 price as the reference point shaping the judgement", keys: ["400", "reference point", "first number", "original price", "starting point", "initial price", "crossed-out"] },
      { label: "Explains that the judgement is made relative to that number", keys: ["relative to", "compared to", "compared with", "adjust", "seems cheap", "looks cheap", "discount", "by comparison"] },
      { label: "Notes that the anchor may be arbitrary or set by the seller", keys: ["arbitrary", "inflated", "made up", "set by the", "never sold", "artificial", "fake"] },
      { label: "Says what the right comparison would be", keys: ["120", "budget", "100", "actual value", "worth", "elsewhere", "alternative", "market price"] }
    ],
    explanation: "This is anchoring. The first number seen, 400, becomes the reference point, and the shopper judges 180 relative to it, so it feels like a gain of 220 instead of a cost of 180. But the anchor was chosen by the seller and may never have been a real selling price. The relevant comparisons are the shopper's own budget of 100 and the 120 alternative; against those, 180 is expensive." },

  { id: "fallacy-09", type: "fallacy", level: 2,
    title: "The homework extension",
    prompt: "'If we let students hand in this one essay a day late, soon they will expect extensions on everything. Then deadlines will mean nothing, nobody will do any work, and the school's standards will collapse completely. So we must refuse.' What flaw in reasoning is at work? Name it and explain.",
    answer: { kind: "text", accept: ["slippery slope", "slippery slope fallacy", "slippery-slope", "thin end of the wedge", "domino fallacy", "camel's nose"] },
    rubric: [
      { label: "Notes the chain from a small step to an extreme outcome", keys: ["chain", "small step", "extreme", "leads to", "escalat", "one thing leads", "catastroph"] },
      { label: "Points out that each link is asserted without evidence", keys: ["no evidence", "without evidence", "assum", "not shown", "unsupported", "no reason to think", "asserted"] },
      { label: "Notes that the chain is unlikely because the uncertainties multiply", keys: ["unlikely", "probab", "each step", "each link", "multipl", "not inevitable", "inevitab"] },
      { label: "Points out that a line can be drawn or the process stopped", keys: ["draw a line", "draw the line", "stop", "limit", "one-off", "policy", "case by case", "exception"] }
    ],
    explanation: "This is a slippery slope fallacy. It claims that one small step, a single one-day extension, will trigger a chain ending in total collapse, but gives no evidence for any link. Each step is merely possible, and the probability of the whole chain is the product of the probabilities of its links, so it is small. The school can also draw a line wherever it likes, for example a one-off extension with a clear rule. The proposal should be judged on its own effects." },

  { id: "fallacy-10", type: "fallacy", level: 2,
    title: "The trustworthy newsletter",
    prompt: "'You can trust everything in the Daily Insight newsletter. How do I know? It says so right on the front page: \"The Daily Insight prints only verified facts.\" And since everything it prints is true, that statement must be true as well.' What flaw in reasoning is at work? Name it and explain.",
    answer: { kind: "text", accept: ["circular reasoning", "begging the question", "circular argument", "circular logic", "petitio principii", "circularity", "circular", "question begging", "question-begging"] },
    rubric: [
      { label: "Notes that the conclusion is used as one of its own premises", keys: ["circular", "assumes what", "assumes the conclusion", "its own premise", "already assumes", "presuppos", "goes in a circle"] },
      { label: "Traces the loop: the newsletter is trusted because the newsletter says so", keys: ["because it says", "says so itself", "its own claim", "itself", "self-", "vouch"] },
      { label: "Notes that an unreliable source would make the same claim", keys: ["unreliable", "liar", "anyone could", "any source could", "would also say", "dishonest", "false newsletter"] },
      { label: "Says that independent evidence is needed", keys: ["independent", "external", "outside", "other source", "fact-check", "track record", "verify"] }
    ],
    explanation: "This is circular reasoning, also called begging the question. The claim that the newsletter is reliable is supported only by the newsletter's own statement, which is trustworthy only if the newsletter is reliable, the very point at issue. The argument goes round in a circle and gives no reason to anyone who doubts it; a dishonest paper could print the same sentence. Reliability must be shown by independent evidence, such as outside fact-checks." },

  { id: "fallacy-11", type: "fallacy", level: 2,
    title: "The full-moon nurse",
    prompt: "A nurse is sure the emergency room gets busier on full-moon nights. 'I have seen it again and again,' she says. On busy full-moon nights she remarks, 'It is the moon.' Busy nights without a full moon and quiet full-moon nights she does not note at all. What cognitive bias is at work? Name it and explain.",
    answer: { kind: "text", accept: ["confirmation bias", "confirmatory bias", "cherry picking", "cherry-picking", "myside bias", "illusory correlation", "selective memory", "selective attention"] },
    rubric: [
      { label: "Notes that she registers the cases that fit her belief", keys: ["fit", "confirm", "support", "notices", "remembers", "agree with", "matches"] },
      { label: "Notes that she ignores the cases that contradict it", keys: ["ignor", "overlook", "forget", "dismiss", "doesn't count", "does not count", "contradict", "disconfirm"] },
      { label: "Identifies all four combinations as necessary for a fair test", keys: ["four", "all nights", "both kinds", "quiet full", "busy nights without", "table", "every night", "non-full"] },
      { label: "Says how to check properly, using records", keys: ["record", "data", "count", "log", "compare", "statistic", "systematic"] }
    ],
    explanation: "This is confirmation bias. The nurse notices and remembers the cases that fit her belief, busy full-moon nights, and overlooks those that do not: quiet full moons and busy ordinary nights. Because only confirming cases are counted, the belief seems ever better supported. A fair test needs all four combinations, taken from admission records, comparing the average workload on full-moon nights with other nights. Studies that do this find no effect." },

  { id: "fallacy-12", type: "fallacy", level: 3,
    title: "Praise and punishment",
    prompt: "A flight instructor says: 'When I praise a cadet for an unusually smooth landing, the next one is usually worse. When I shout at a cadet for an unusually bad landing, the next one is usually better. So praise harms performance and punishment improves it.' What statistical error is behind this? Name it and explain.",
    answer: { kind: "text", accept: ["regression to the mean", "regression toward the mean", "regression towards the mean", "regression fallacy", "regression", "reversion to the mean", "mean reversion", "regression to mean"] },
    rubric: [
      { label: "Notes that each landing combines skill with chance variation", keys: ["chance", "luck", "random", "variation", "variab", "noise", "fluctuat"] },
      { label: "Explains that an extreme result tends to be followed by a more typical one", keys: ["extreme", "unusual", "closer to average", "back to", "typical", "toward the average", "towards the average", "more average"] },
      { label: "Says the change would happen without any feedback", keys: ["regardless", "anyway", "either way", "without any", "even if he said nothing", "would have happened", "no matter"] },
      { label: "Identifies the false causal credit given to praise and shouting", keys: ["caus", "attribut", "credit", "illusion", "mistak", "wrongly"] },
      { label: "Suggests a fair test, such as comparing with cadets given no feedback", keys: ["control", "compare", "no feedback", "experiment", "randomi", "test", "group"] }
    ],
    explanation: "This is regression to the mean. A landing reflects skill plus luck. An unusually good one probably had good luck, an unusually bad one bad luck, and luck does not repeat, so the next landing tends to be closer to the cadet's average whatever the instructor says. He praises after peaks and shouts after troughs, then credits his words with a change that would have occurred anyway. Testing the claim needs a comparison with cadets given no feedback at all." },

  { id: "fallacy-13", type: "fallacy", level: 3,
    title: "Linda the bank teller",
    prompt: "Linda is 31, outspoken and very bright. As a student she cared deeply about discrimination and joined protests. Most people asked say it is more likely that 'Linda is a bank teller and active in the feminist movement' than that 'Linda is a bank teller'. What error of reasoning is this? Name it and explain.",
    answer: { kind: "text", accept: ["conjunction fallacy", "conjunction", "conjunction error", "linda problem", "the linda problem", "representativeness", "representativeness heuristic", "conjunction effect"] },
    rubric: [
      { label: "States that a conjunction cannot be more probable than one of its parts", keys: ["cannot be more", "can't be more", "at most", "less than or equal", "never more", "both", "conjunction"] },
      { label: "Uses subset reasoning: feminist bank tellers are a subset of bank tellers", keys: ["subset", "included in", "every feminist bank teller", "all feminist bank tellers", "part of", "contained", "venn"] },
      { label: "Explains the pull: the description fits the stereotype", keys: ["stereotyp", "represent", "fits", "resembl", "similar", "plausib", "story", "description"] },
      { label: "Distinguishes plausibility or detail from probability", keys: ["detail", "more specific", "plausib", "likelihood", "probab", "added condition", "extra condition"] }
    ],
    explanation: "This is the conjunction fallacy. Every feminist bank teller is a bank teller, so the first group is a subset of the second and cannot be more probable: P(A and B) is never greater than P(A). People go wrong because they judge by representativeness: the description resembles a feminist, so the detailed option feels like a better story. But each added detail, however fitting, can only lower the probability. Plausibility is not likelihood." },

  { id: "fallacy-14", type: "fallacy", level: 3,
    title: "One in a million",
    prompt: "At a trial in a country of 60 million people, an expert testifies: 'The chance that a random innocent person's DNA would match the sample is 1 in a million.' The prosecutor concludes: 'So there is only a 1 in a million chance that the defendant is innocent.' There is no other evidence. What is the error? Name it and explain.",
    answer: { kind: "text", accept: ["prosecutor's fallacy", "prosecutors fallacy", "prosecutor fallacy", "the prosecutor's fallacy", "base rate fallacy", "base rate neglect", "base-rate neglect", "base-rate fallacy", "transposed conditional", "confusion of the inverse", "inverse fallacy", "conditional probability fallacy"] },
    rubric: [
      { label: "Distinguishes P(match given innocent) from P(innocent given match)", keys: ["given", "conditional", "p(match", "p(innocent", "inverse", "transpos", "the other way round", "not the same as"] },
      { label: "Counts how many people in the population would match by chance", keys: ["60 people", "about 60", "60 match", "60 million", "other people would match", "sixty", "how many people"] },
      { label: "Brings in the prior probability or base rate of guilt", keys: ["prior", "base rate", "before the dna", "other evidence", "one of 60 million", "initial probability", "pool of suspects"] },
      { label: "Concludes that the chance of innocence is far higher than one in a million", keys: ["1 in 61", "60 in 61", "60/61", "98%", "far higher", "much higher", "most likely innocent", "probably innocent"] },
      { label: "Names Bayes' rule or frames the reasoning as updating", keys: ["bayes", "updat", "posterior", "likelihood ratio", "odds"] }
    ],
    explanation: "This is the prosecutor's fallacy: confusing P(match | innocent) with P(innocent | match), a form of base rate neglect. Among 60 million people, about 60 innocent people would match by chance, plus the one true source. With no other evidence, the defendant is just one of about 61 matching people, so the chance of innocence is about 60/61, around 98%, not one in a million. The DNA is strong evidence, but its weight depends on the prior probability of guilt." }
];
