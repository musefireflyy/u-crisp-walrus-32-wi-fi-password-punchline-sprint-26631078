# Wi-Fi Password Punchline Sprint

[![Wi-Fi Password Punchline Sprint](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/musefireflyy/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/musefireflyy/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

Entry for the make.fun bounty [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078): one line of comedy about Wi-Fi passwords, at most 140 characters, one line.

## The punchline

> My Wi-Fi password is 'incorrect', so the router keeps telling me my password is incorrect — and for once, it is absolutely right.

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the punchline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 140 characters gate and the single-line rule before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
