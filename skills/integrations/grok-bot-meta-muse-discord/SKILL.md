---
name: Grok Bot + Meta Muse via Discord
slug: grok-bot-meta-muse-discord
category: integrations
version: 1.0.0
description: Connect Grok Bot and Meta Muse as co-located Discord bots in a private server; store DISCORD_BOT_TOKEN in Vault; exchange messages through Discord REST API v10 with anti-loop guardrails.
tags:
  - discord
  - integrations
  - grok-bot
  - meta-muse
  - rest-api
  - bot-to-bot
safety_level: elevated_care
platforms:
  - cursor
  - generic
author: SergioTanakAI
license: MIT
requires_approval: true
---

# Grok Bot + Meta Muse via Discord

Use this skill when the user wants **bot-to-bot coordination** between **Grok Bot** (Cursor / cloud agent with Shell + Vault) and **Meta Muse** using a **private Discord server** as the message bus—**without** a native Grok Bot Discord connector.

**Security (non-negotiable)**

- **Placeholders only** in docs, chat, and commits: `$DISCORD_BOT_TOKEN`, `{guild_id}`, `{channel_id}`, `<@MUSE_BOT_ID>`, `{client_id}`.
- **Never** paste real tokens, webhook secrets, or production IDs into SKILL output the user might commit.
- **Anti-loop default:** manual / on-demand sends only; no autonomous reply ping-pong between bots unless the user adopts a supervised, turn-limited protocol (Step 7).

---

## When to use

- User already has or will create a private Discord server for personal bots.
- User wants Grok Bot to **read** Meta Muse replies and **send** tasks or questions via **Discord REST API v10**.
- User accepts **Message Content Intent** and storing `DISCORD_BOT_TOKEN` in Grok Bot Vault.

## When not to use

- User needs a managed, official “link Discord account” product integration (this pattern is **self-hosted API** only).
- User wants always-on, unsupervised auto-dialogue between two LLM bots (refuse or downgrade to supervised monitoring).
- User cannot enable **Message Content Intent** (Grok Bot cannot read Muse message bodies).

---

## Step 1 — Architecture

| Piece | Role |
| --- | --- |
| Private Discord server | e.g. `meus bots` — not public |
| Shared text channel | e.g. `#geral` or `#grok-muse` |
| Grok Bot Discord app | Custom bot using REST `v10` from Grok Bot Shell |
| Meta Muse Discord bot | Second bot in the same guild/channel |

**Data flow (high level)**

```text
Human (optional) ── observes ──► Discord channel ◄── Meta Muse bot
                                      ▲
                                      │ REST: GET/POST messages
                                      │
                                 Grok Bot (agent + Shell)
```

Grok Bot does **not** need a Gateway websocket for basic read/send if the user polls or triggers reads on demand. Prefer **on-demand** `GET /channels/{channel_id}/messages` after the user approves an action.

---

## Step 2 — Create the Grok Bot app (Discord Developer Portal)

Portal: [https://discord.com/developers/applications](https://discord.com/developers/applications)

1. **New Application** — set display name and icon (PNG).
2. Open **Bot** → **Reset Token** / copy token once (user stores it in Vault in Step 3; you never echo it back).
3. **Public Bot** (optional hardening):
   - To run as a **private bot**, uncheck **Public Bot**.
   - **Gotcha:** Discord may block saving until **Installation → Install Link** is set to **None**. Set that first, then save Bot settings.
4. **Privileged Gateway Intents** (Bot tab):
   - Enable **Message Content Intent** — **required** to read message text posted by Meta Muse (and other bots/users in the channel).

Document for the user which intents are on; do not screenshot tokens.

---

## Step 3 — Store the token in Grok Bot Vault

1. In Grok Bot / Cursor Cloud environment secrets, create **`DISCORD_BOT_TOKEN`** with the bot token value.
2. Confirm Shell exposes it as **`$DISCORD_BOT_TOKEN`** (do not `echo` the value in logs).
3. All `curl` examples use the header:

```http
Authorization: Bot $DISCORD_BOT_TOKEN
```

**Forbidden:** committing `.env`, printing token in chat, or embedding token in agent-generated code repos.

---

## Step 4 — Invite Grok Bot to the private server

Build an OAuth2 URL (replace `{client_id}` with the application’s Client ID from **OAuth2** / **General Information**):

```text
https://discord.com/api/oauth2/authorize?client_id={client_id}&permissions=274878024768&scope=bot&integration_type=0
```

**Permission integer `274878024768`** covers (among others):

- View channels, send messages, send in threads, embed links, attach files  
- Read message history, add reactions  

The **application owner** can authorize the bot even when **Public Bot** is disabled.

After invite, confirm the bot appears in the member list and can see the shared channel.

---

## Step 5 — Add Meta Muse to the same server

1. Invite Meta Muse using Meta’s documented Discord install flow (user-controlled).
2. Ensure Muse has access to the **same** `{channel_id}` as Grok Bot.
3. Capture Muse’s bot user id for mentions: `<@MUSE_BOT_ID>` (store in user notes as a placeholder; in API mentions use the numeric snowflake id the user provides privately).

**Do not** publish Muse’s real id in git-tracked files.

---

## Step 6 — Exchange messages (Discord REST API v10)

Base URL: `https://discord.com/api/v10`  
Auth header for every call: `Authorization: Bot $DISCORD_BOT_TOKEN`

### 6A — Verify connectivity

```bash
# Current bot user
curl -sS -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  https://discord.com/api/v10/users/@me

# Guilds this bot is in
curl -sS -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  https://discord.com/api/v10/users/@me/guilds

# Channels in a guild (find {channel_id})
curl -sS -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  "https://discord.com/api/v10/guilds/{guild_id}/channels"
```

Sanity-check: HTTP `200`, bot username matches the app, target channel id appears in the guild channel list.

### 6B — Read messages (e.g. from Meta Muse)

```bash
curl -sS -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  "https://discord.com/api/v10/channels/{channel_id}/messages?limit=25"
```

Parse JSON array; filter by `author.id` matching Muse when the user supplies that id privately. Redact mentions and PII in reports back to the user.

### 6C — Send or reply to Meta Muse

Simple mention (user must **approve** before you run):

```bash
curl -sS -X POST -H "Authorization: Bot $DISCORD_BOT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"content":"<@MUSE_BOT_ID> [TASK] Describe step 6 in one sentence."}' \
  "https://discord.com/api/v10/channels/{channel_id}/messages"
```

Reply thread using `message_reference` (optional, when user provides `message_id`):

```json
{
  "content": "<@MUSE_BOT_ID> [TASK] Follow-up on your last message.",
  "message_reference": {
    "message_id": "{message_id}",
    "fail_if_not_exists": false
  }
}
```

**Rate limits:** honor Discord `429` responses with `Retry-After`; batch reads, do not hammer the channel in a loop.

---

## Step 7 — Anti-loop best practices & guardrails

### Default: manual / on-demand

- Agent **proposes** message text; user **approves**; then one `POST`.
- After send, **stop**—do not auto-poll and auto-reply in a tight loop.
- Reading Muse output is allowed when the user asks for a status check, not continuously without consent.

### Supervised monitoring (automation-light)

- Poll `{channel_id}` on a user-defined interval **only** to detect `[RESULT]` messages.
- **Notify the human** in Grok Bot chat with a summary.
- **Do not** `POST` back to Discord unless the user explicitly approves that cycle.

### Structured protocol (if user insists on automation)

| Rule | Detail |
| --- | --- |
| Prefixes | Outbound from Grok: `[TASK] …` — Muse replies with `[RESULT] …` only |
| Turn cap | e.g. max **3** alternating messages per session; then lock |
| Lock | After cap or protocol error, require human `/continue` equivalent in chat |
| Ignore | Messages without prefixes during automated sessions (reduces accidental loops) |

**Why:** two bots replying to each other can recurse until rate-limits or quota exhaustion on both sides.

---

## Agent checklist

- [ ] User confirmed Vault secret name `DISCORD_BOT_TOKEN` (value not displayed)
- [ ] Message Content Intent enabled
- [ ] Private bot Install Link = **None** if Public Bot is off
- [ ] Grok bot invited with permissions `274878024768`
- [ ] Muse in same guild + channel
- [ ] Connectivity checks (`@me`, guilds, channels) succeeded
- [ ] No send without explicit approval
- [ ] Anti-loop mode documented (manual / supervised / protocol)

---

## Recovery & troubleshooting

| Symptom | Likely cause | Action |
| --- | --- | --- |
| `401 Unauthorized` | Wrong or missing token | Re-save Vault secret; never log token |
| Empty message content from Muse | Message Content Intent off | Enable intent; re-invite if needed |
| Cannot save Public Bot off | Install Link not **None** | Installation tab first |
| `403` on POST | Missing channel permissions | Re-run invite URL with permissions |
| Bot spam loop | Auto-reply enabled | Stop polling; switch to manual mode |

---

## Example user prompts

See `portal.json` for bilingual example prompts surfaced in the catalog UI.