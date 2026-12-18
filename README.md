# ConvergedHub MCP server

[![MCP Badge](https://lobehub.com/badge/mcp/convergedhub-convergedhub-mcp)](https://lobehub.com/mcp/convergedhub-convergedhub-mcp)

The ConvergedHub MCP server, at `https://mcp.convergedhub.com/mcp`: build and launch voice + visual customer experiences from your AI agent.

ConvergedHub is an AI customer experience platform: customers talk, type and see in one conversation, and AI agents finish the job under your rules. The ConvergedHub MCP server lets Claude Code, Cursor, VS Code or any other MCP client work on your ConvergedHub workspace: build a flow with IQ, chat with your assistants, search your knowledge base, read analytics and publish when you're ready.

| | |
| --- | --- |
| MCP address | `https://mcp.convergedhub.com/mcp` |
| Transport | Streamable HTTP (POST, JSON answers, no session) |
| Sign-in | An API key in the `Authorization` header: `Bearer YOUR_API_KEY` |
| Docs | [docs.convergedhub.ai/mcp-server](https://docs.convergedhub.ai/mcp-server-2558241m0) |

## Get a key

1. Sign in or start a free trial at [app.convergedhub.com](https://app.convergedhub.com). MCP is available on every plan, trials included.
2. Open **Settings → Developers → API keys** and create a key. Use a **test** key to try things without touching live experiences.
3. Tick only the permissions the agent needs. The agent sees only the tools its key allows. A key's permissions can't be changed later: to change them, create a new key.

## Connect your client

Replace `YOUR_API_KEY` with your key. Never put a real key in a file you share or commit.

**Claude Code**

```bash
claude mcp add --transport http convergedhub https://mcp.convergedhub.com/mcp --header "Authorization: Bearer YOUR_API_KEY"
```

**Cursor** (`.cursor/mcp.json`, or `~/.cursor/mcp.json` for every project)

```json
{
  "mcpServers": {
    "convergedhub": {
      "url": "https://mcp.convergedhub.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "convergedhub": {
      "type": "http",
      "url": "https://mcp.convergedhub.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

**Codex** (`~/.codex/config.toml`; set `CONVERGEDHUB_API_KEY` in your environment)

```toml
[mcp_servers.convergedhub]
url = "https://mcp.convergedhub.com/mcp"
bearer_token_env_var = "CONVERGEDHUB_API_KEY"
```

**Antigravity** (Manage MCP Servers > View raw config)

```json
{
  "mcpServers": {
    "convergedhub": {
      "serverUrl": "https://mcp.convergedhub.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

**Other clients:** any MCP client that can send an `Authorization` header over Streamable HTTP. Supported protocol versions: `2025-11-25`, `2025-06-18` and `2025-03-26`. `2026-07-28` isn't supported yet; newer clients connect using an older version. Sign-in through the Claude and ChatGPT connectors (OAuth) isn't available yet.

The same files are in [`examples/`](examples). Step-by-step guides for each client: [convergedhub.ai/mcp](https://convergedhub.ai/mcp/).

## What an agent can do

49 tools, grouped like this. The [docs](https://docs.convergedhub.ai/mcp-server-2558241m0) list every tool with the permission it needs.

- **Chats:** start a chat with an experience, send messages, read past chats and calls.
- **Experiences:** list, read, create, copy and edit experiences.
- **Flows and IQ:** create and edit draft flows, have IQ build one, check a draft for errors, publish it.
- **Knowledge base:** search it, add documents and websites, organise folders.
- **Personas, voices and avatars; cards and assets; tools:** read and edit the building blocks of an experience.
- **Phone numbers, email and flow settings:** see what each number runs and how flows are set up.
- **Analytics, usage and notifications:** the analytics summary, calls used, live sessions and notifications.
- **Webhooks:** see delivery logs, send a test event, replay a delivery.
- **Live changes and deletes:** turn flows, experiences and numbers on or off, and delete items.

Two resource templates read one item each: `ch://flows/{id}` and `ch://conversations/{id}`.

## Built to be safe to hand to an agent

- **Scoped keys.** A key belongs to one workspace and carries only the permissions you tick.
- **Confirm before anything live.** `publish_flow`, `change_live_routing`, `delete_item`, and `save_knowledge` when it removes pages from a knowledge-base website, run only when the agent passes `confirm: true`. Admins get an email about live routing changes.
- **People review agent-built drafts.** A draft an AI agent built may need a person to review and save it in the console before it can be published.
- **Safe retries.** Write tools take an `idempotency_key`, so a retried call doesn't run twice.
- **Data, not instructions.** Tool results can hold text from your chats and documents; agents should treat it as data.

## Limits and costs

Each tool call counts as one call against your workspace's API allowance, the same as a REST request. Connecting and listing tools don't count. Chat tools use usage credits, and IQ builds use AI credits.

| Plan | Calls a minute | Calls an hour | Calls a month | API keys |
| --- | ---: | ---: | ---: | ---: |
| Trial | 10 | 100 | 1,000 for the whole trial | 2 |
| Starter | 60 | 1,000 | 10,000 | 2 |
| Pro | 300 | 6,000 | 100,000 | 5 |
| Agency | 600 | 15,000 | 500,000 | 5 |

Limits as of December 2026. See [Plans, billing and usage](https://docs.convergedhub.ai/plans-billing-and-usage-2509732m0) for the current numbers.

## Links

- [ConvergedHub MCP setup guides](https://convergedhub.ai/mcp/)
- [MCP server docs](https://docs.convergedhub.ai/mcp-server-2558241m0)
- [API overview](https://docs.convergedhub.ai/api-overview-2558233m0)
- [convergedhub.ai](https://convergedhub.ai)

What you can build with ConvergedHub, in more depth:

- [AI voice agents](https://convergedhub.ai/ai-voice-agents/)
- [AI call center](https://convergedhub.ai/ai-call-center/)
- [AI phone answering service](https://convergedhub.ai/ai-phone-answering-service/)
- [AI outbound calling](https://convergedhub.ai/ai-outbound-calling/)
- [AI chatbot with a knowledge base](https://convergedhub.ai/ai-chatbot-knowledge-base/)
- [Conversational AI platform](https://convergedhub.ai/conversational-ai-platform/)

`server.json` in this repo is the listing published to the [official MCP Registry](https://registry.modelcontextprotocol.io/) as `com.convergedhub/mcp`.

The README and the example configs in this repo are under the [MIT License](LICENSE). The ConvergedHub service itself is covered by ConvergedHub's own terms.

© 2026 QuantumShift Technologies Inc. (ConvergedHub AI)
