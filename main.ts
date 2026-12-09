// Wi-Fi Password Punchline Sprint: one line of comedy about Wi-Fi passwords.
// The password is literally "incorrect", so the router's error message is true.
// Second pass: the em dash stays — it is the beat where the router admits it is right.
import * as fs from "node:fs";

const head = "My Wi-Fi password is 'incorrect', ";
const middle = "so the router keeps telling me my password is incorrect ";
const tail = "— and for once, it is absolutely right.";
const joke = head + middle + tail;

const size = [...joke].length;
if (size < 1 || size > 140) {
  throw new Error("joke length must be 1-140 characters, got " + size);
}
if (joke.includes("\n")) {
  throw new Error("joke must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = dir + "/entry.txt";
fs.writeFileSync(target, joke, "utf8");
fs.chmodSync(target, 0o644);
console.log("punchline filed: " + size + " characters -> " + target);
