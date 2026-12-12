// external-marvel-rivals — state dump (uh3b-bd3bf6)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[uh3b-bd3bf6]", list.join(", ")));
// 6gmq-afa0
# 74ufxq
