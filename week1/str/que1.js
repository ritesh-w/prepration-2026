/*
  Given a string s, find a way to reverse the order of the words in the given string.

  Note: string may contain leading or trailing dots(.) or
  multiple trailing dots(.) between two words. The returned
  string should only have a single dot(.) separating the words.

  Examples:

  Input: s = "i.like.this.program.very.much"
  Output: much.very.program.this.like.i
  Explanation: The words in the input string are reversed while
  maintaining the dots as separators, resulting in "much.very.program.this.like.i".

  Input: s = ”..geeks..for.geeks.”
  Output: geeks.for.geeks

  Input: s = "...home......"
  Output: home
  */

const reverse = (s) => {
  if (!s) return "";
  const words = s.split(".");
  return words.reverse().join(".");
};

console.log(reverse("i.like.this.program.very.much"));
console.log(reverse("..geeks..for.geeks."));
