/** What counts as human-written. The rules page shows all of it, the home page the first three. */
export const ALLOWED: [string, string][] = [
  ["Spelling and grammar", "Fixing typos and grammar in text you wrote."],
  ["Rephrasing your own words", "Asking AI to tighten a sentence you already drafted."],
  ["Testing an idea", "Arguing with AI about your thinking. You still write it."],
  ["Help with research", "Summing up sources that you then read and check yourself."],
  ["Translating your writing", "Putting text you wrote into another language."],
  ["Help with an outline", "Sketching the structure, as long as you write the text."],
];

export const NOT_ALLOWED: [string, string][] = [
  ["Full articles from a prompt", "Generating whole posts from a topic, start to end."],
  ["AI writes, you lightly edit", "The words are the machine's. You only changed a few."],
  ["Written by AI in your name", "Published as yours, but a model wrote it."],
  ["Bulk pages for search", "Text made to rank, not to say something."],
  ["No human idea behind it", "The thinking came from AI, not only the typing."],
];
