/* =========================================================
   SPELLING BEE - WEEK 8 — VOCABULARY LIST
   -----------------------------------------------------------
   Real vocabulary + audio recorded with ElevenLabs, split into
   two phases. Each entry:
     word:        the correct English spelling
     audio:       filename inside assets/audio/ (word clips live
                  in the words/ subfolder, sentence clips in the
                  sentences/ subfolder)
     hintEN:      English definition, always shown below "Listen"
     properWords: exact tokens from `word` whose capitalization
                  must match (none here — no proper nouns)
   ========================================================= */
const SPELLING_PHASES = [
  {
    name: "Phase 1",
    words: [
      { word: "obscenity", audio: "words/obscenity.mp3", hintEN: "A very rude or offensive word or action.", properWords: [] },
      { word: "obscenities", audio: "words/obscenities.mp3", hintEN: "More than one rude or offensive word or action.", properWords: [] },
      { word: "amenity", audio: "words/amenity.mp3", hintEN: "A useful or pleasant feature or service in a place, like a pool or parking.", properWords: [] },
      { word: "amenities", audio: "words/amenities.mp3", hintEN: "More than one useful or pleasant feature or service in a place.", properWords: [] },
      { word: "serenity", audio: "words/serenity.mp3", hintEN: "A feeling of being calm and peaceful.", properWords: [] },
      { word: "dignity", audio: "words/dignity.mp3", hintEN: "A calm, serious manner that makes people respect you.", properWords: [] },
      { word: "indignity", audio: "words/indignity.mp3", hintEN: "Treatment that makes someone feel embarrassed or disrespected.", properWords: [] },
      { word: "indignities", audio: "words/indignities.mp3", hintEN: "More than one treatment that makes someone feel embarrassed or disrespected.", properWords: [] },
      { word: "maternity", audio: "words/maternity.mp3", hintEN: "The state of being or becoming a mother.", properWords: [] },
      { word: "maternal", audio: "words/maternal.mp3", hintEN: "Relating to being a mother, or acting like a caring mother.", properWords: [] },
      { word: "eternity", audio: "words/eternity.mp3", hintEN: "Time that never ends.", properWords: [] },
      { word: "eternal", audio: "words/eternal.mp3", hintEN: "Lasting forever, with no end.", properWords: [] },
      { word: "unity", audio: "words/unity.mp3", hintEN: "The state of being joined together as one.", properWords: [] },
      { word: "community", audio: "words/community.mp3", hintEN: "A group of people who live in the same area or share something in common.", properWords: [] },
      { word: "immunity", audio: "words/immunity.mp3", hintEN: "The body's ability to resist a disease, or protection from a rule or punishment.", properWords: [] },
      { word: "communities", audio: "words/communities.mp3", hintEN: "More than one group of people who live in the same area or share something in common.", properWords: [] },
      { word: "necessity", audio: "words/necessity.mp3", hintEN: "Something that is needed; the state of being needed.", properWords: [] },
      { word: "necessities", audio: "words/necessities.mp3", hintEN: "More than one thing that is needed.", properWords: [] },
      { word: "necessary", audio: "words/necessary.mp3", hintEN: "Needed; required.", properWords: [] },
      { word: "necessarily", audio: "words/necessarily.mp3", hintEN: "In a way that must happen; definitely (often used in \"not necessarily\").", properWords: [] },
    ]
  },
  {
    name: "Phase 2",
    words: [
      { word: "charity", audio: "words/charity.mp3", hintEN: "Help given to people in need, or an organization that gives that help.", properWords: [] },
      { word: "charities", audio: "words/charities.mp3", hintEN: "More than one organization that helps people in need.", properWords: [] },
      { word: "opportunity", audio: "words/opportunity.mp3", hintEN: "A good chance to do something.", properWords: [] },
      { word: "opportunities", audio: "words/opportunities.mp3", hintEN: "More than one good chance to do something.", properWords: [] },
      { word: "irregularity", audio: "words/irregularity.mp3", hintEN: "Something that is not normal, even, or following the usual pattern.", properWords: [] },
      { word: "irregularities", audio: "words/irregularities.mp3", hintEN: "More than one thing that is not normal or doesn't follow the usual pattern.", properWords: [] },
      { word: "peculiarity", audio: "words/peculiarity.mp3", hintEN: "An unusual or strange feature that makes something different.", properWords: [] },
      { word: "peculiarities", audio: "words/peculiarities.mp3", hintEN: "More than one unusual or strange feature.", properWords: [] },
      { word: "sincerity", audio: "words/sincerity.mp3", hintEN: "The quality of being honest and really meaning what you say.", properWords: [] },
      { word: "insincerity", audio: "words/insincerity.mp3", hintEN: "The quality of not really meaning what you say.", properWords: [] },
      { word: "celebrity", audio: "words/celebrity.mp3", hintEN: "A famous person.", properWords: [] },
      { word: "celebrities", audio: "words/celebrities.mp3", hintEN: "More than one famous person.", properWords: [] },
      { word: "sensitivity", audio: "words/sensitivity.mp3", hintEN: "The quality of noticing and caring about other people's feelings.", properWords: [] },
      { word: "creativity", audio: "words/creativity.mp3", hintEN: "The ability to come up with new and original ideas.", properWords: [] },
      { word: "authority", audio: "words/authority.mp3", hintEN: "The power or right to give orders or make decisions, or a person/group with that power.", properWords: [] },
      { word: "authorities", audio: "words/authorities.mp3", hintEN: "People or groups with the power to make decisions or enforce rules.", properWords: [] },
      { word: "majority", audio: "words/majority.mp3", hintEN: "More than half of a group.", properWords: [] },
      { word: "majorities", audio: "words/majorities.mp3", hintEN: "More than one group where more than half agree or belong.", properWords: [] },
      { word: "minority", audio: "words/minority.mp3", hintEN: "Less than half of a group, especially a smaller group within a larger one.", properWords: [] },
      { word: "minorities", audio: "words/minorities.mp3", hintEN: "More than one smaller group within a larger one.", properWords: [] },
    ]
  }
];

/* =========================================================
   PRACTICE — LETTER SCRAMBLE
   -----------------------------------------------------------
   Every word in this list is a single word with no spaces or
   apostrophes, so all 40 are usable in the tap-the-letters
   Practice round.
   ========================================================= */
const CHALLENGE_WORDS = [
  { word: "obscenity", audio: "words/obscenity.mp3", hintEN: "A very rude or offensive word or action." },
  { word: "obscenities", audio: "words/obscenities.mp3", hintEN: "More than one rude or offensive word or action." },
  { word: "amenity", audio: "words/amenity.mp3", hintEN: "A useful or pleasant feature or service in a place, like a pool or parking." },
  { word: "amenities", audio: "words/amenities.mp3", hintEN: "More than one useful or pleasant feature or service in a place." },
  { word: "serenity", audio: "words/serenity.mp3", hintEN: "A feeling of being calm and peaceful." },
  { word: "dignity", audio: "words/dignity.mp3", hintEN: "A calm, serious manner that makes people respect you." },
  { word: "indignity", audio: "words/indignity.mp3", hintEN: "Treatment that makes someone feel embarrassed or disrespected." },
  { word: "indignities", audio: "words/indignities.mp3", hintEN: "More than one treatment that makes someone feel embarrassed or disrespected." },
  { word: "maternity", audio: "words/maternity.mp3", hintEN: "The state of being or becoming a mother." },
  { word: "maternal", audio: "words/maternal.mp3", hintEN: "Relating to being a mother, or acting like a caring mother." },
  { word: "eternity", audio: "words/eternity.mp3", hintEN: "Time that never ends." },
  { word: "eternal", audio: "words/eternal.mp3", hintEN: "Lasting forever, with no end." },
  { word: "unity", audio: "words/unity.mp3", hintEN: "The state of being joined together as one." },
  { word: "community", audio: "words/community.mp3", hintEN: "A group of people who live in the same area or share something in common." },
  { word: "immunity", audio: "words/immunity.mp3", hintEN: "The body's ability to resist a disease, or protection from a rule or punishment." },
  { word: "communities", audio: "words/communities.mp3", hintEN: "More than one group of people who live in the same area or share something in common." },
  { word: "necessity", audio: "words/necessity.mp3", hintEN: "Something that is needed; the state of being needed." },
  { word: "necessities", audio: "words/necessities.mp3", hintEN: "More than one thing that is needed." },
  { word: "necessary", audio: "words/necessary.mp3", hintEN: "Needed; required." },
  { word: "necessarily", audio: "words/necessarily.mp3", hintEN: "In a way that must happen; definitely (often used in \"not necessarily\")." },
  { word: "charity", audio: "words/charity.mp3", hintEN: "Help given to people in need, or an organization that gives that help." },
  { word: "charities", audio: "words/charities.mp3", hintEN: "More than one organization that helps people in need." },
  { word: "opportunity", audio: "words/opportunity.mp3", hintEN: "A good chance to do something." },
  { word: "opportunities", audio: "words/opportunities.mp3", hintEN: "More than one good chance to do something." },
  { word: "irregularity", audio: "words/irregularity.mp3", hintEN: "Something that is not normal, even, or following the usual pattern." },
  { word: "irregularities", audio: "words/irregularities.mp3", hintEN: "More than one thing that is not normal or doesn't follow the usual pattern." },
  { word: "peculiarity", audio: "words/peculiarity.mp3", hintEN: "An unusual or strange feature that makes something different." },
  { word: "peculiarities", audio: "words/peculiarities.mp3", hintEN: "More than one unusual or strange feature." },
  { word: "sincerity", audio: "words/sincerity.mp3", hintEN: "The quality of being honest and really meaning what you say." },
  { word: "insincerity", audio: "words/insincerity.mp3", hintEN: "The quality of not really meaning what you say." },
  { word: "celebrity", audio: "words/celebrity.mp3", hintEN: "A famous person." },
  { word: "celebrities", audio: "words/celebrities.mp3", hintEN: "More than one famous person." },
  { word: "sensitivity", audio: "words/sensitivity.mp3", hintEN: "The quality of noticing and caring about other people's feelings." },
  { word: "creativity", audio: "words/creativity.mp3", hintEN: "The ability to come up with new and original ideas." },
  { word: "authority", audio: "words/authority.mp3", hintEN: "The power or right to give orders or make decisions, or a person/group with that power." },
  { word: "authorities", audio: "words/authorities.mp3", hintEN: "People or groups with the power to make decisions or enforce rules." },
  { word: "majority", audio: "words/majority.mp3", hintEN: "More than half of a group." },
  { word: "majorities", audio: "words/majorities.mp3", hintEN: "More than one group where more than half agree or belong." },
  { word: "minority", audio: "words/minority.mp3", hintEN: "Less than half of a group, especially a smaller group within a larger one." },
  { word: "minorities", audio: "words/minorities.mp3", hintEN: "More than one smaller group within a larger one." },
];

/* =========================================================
   SENTENCE BUZZ — FULL SENTENCES
   -----------------------------------------------------------
   Same "type what you hear" engine as Phase 1/2. Several
   sentences have internal commas; comma placement is NOT
   graded (see tokenize() in game.js) — only the spelling of
   each word counts. hintEN gives a non-revealing paraphrase.
   ========================================================= */
const SENTENCES = [
  { word: "The community showed unity and charity.", audio: "sentences/community-unity-charity.mp3", hintEN: "The group of people showed togetherness and generosity.", properWords: [] },
  { word: "The celebrity thanked the community for the charity.", audio: "sentences/celebrity-community-charity.mp3", hintEN: "The famous person thanked the group of people for the generosity shown.", properWords: [] },
  { word: "Sincerity, dignity, and serenity make a good friend.", audio: "sentences/sincerity-dignity-serenity.mp3", hintEN: "Being honest, carrying yourself with respect, and staying calm make someone a good friend.", properWords: [] },
  { word: "The opportunity helped the minority join the community.", audio: "sentences/opportunity-minority-community.mp3", hintEN: "The good chance helped the smaller group become part of the larger group.", properWords: [] },
  { word: "Creativity and sensitivity are a necessity in art.", audio: "sentences/creativity-sensitivity-necessity.mp3", hintEN: "Original ideas and caring about feelings are both needed in art.", properWords: [] },
  { word: "The majority and the minority worked in unity.", audio: "sentences/majority-minority-unity.mp3", hintEN: "The bigger group and the smaller group worked together as one.", properWords: [] },
  { word: "The authorities gave the community an opportunity to help.", audio: "sentences/authorities-community-opportunity.mp3", hintEN: "The people in charge gave the group a good chance to help.", properWords: [] },
  { word: "Necessity and opportunity can inspire creativity.", audio: "sentences/necessity-opportunity-creativity.mp3", hintEN: "Needing something, and having a good chance, can spark original ideas.", properWords: [] },
  { word: "The charities served the communities with sincerity.", audio: "sentences/charities-communities-sincerity.mp3", hintEN: "The helping organizations served the groups of people honestly.", properWords: [] },
  { word: "Dignity, unity, serenity, and charity make people happy.", audio: "sentences/dignity-unity-serenity-charity.mp3", hintEN: "Self-respect, togetherness, calmness, and generosity make people happy.", properWords: [] },
];
