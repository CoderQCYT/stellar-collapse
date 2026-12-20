# Stellar Collapse

A dark space theme for Claude Code in the desktop and mobile apps. A nebula drifts behind the conversation, a black hole spins in the top-right corner and a blue star pulses in the top-left. Your messages get an orange edge and Claude's get a cyan one. A quiet hum and a chime when Claude finishes play once you press the speaker button in the title bar.

## Install

At the prompt of a Claude Code session:

```
/plugin install stellar-collapse --marketplace CoderQCYT/stellar-collapse
```

Answer `y` to add the marketplace, then pick a scope (user, for every project).

To load it in cloud sessions, add this to the cloud environment's setup script:

```
git clone --depth 1 https://github.com/CoderQCYT/stellar-collapse ~/.claude/skills/stellar-collapse || true
```
