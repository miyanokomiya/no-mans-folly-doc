# AI clients (MCP)

:::warning Experimental
This functionality is experimental. Its behavior may change.
:::

AI clients such as Claude can read and edit the diagram you're opening. There are two ways to connect them.

| | [AI access](#ai-access) | [Local MCP server](#local-mcp-server) |
| --- | --- | --- |
| AI clients | Claude on the web, and clients on your device such as Claude Code | Clients on your device, such as Claude Code and Claude Desktop |
| What you install | Nothing | [Node.js](https://nodejs.org/) |
| Where your diagram goes | To the AI client through the server of No-man's folly, which doesn't store it | To the AI client directly on your device |

In both ways, **AI clients send what they read to their AI models**.

## AI access
### Connect Claude on the web
1. Open a diagram in [No-man's folly](https://no-mans-folly.com/).
2. Open the `AI` tab in the right panel, and turn on `AI access`.
3. Copy the address in `How to connect`.
4. In the same browser, open the [connectors page](https://claude.ai/customize/connectors) of Claude, and add a custom connector with the address. See [the guide of Claude](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) for the details, including Team and Enterprise plans.
5. Connect it, and click `Allow` in the page of No-man's folly.
6. Ask Claude "What is open in No-man's folly?".

:::warning
Click `Allow` only if you have just started connecting from your own AI client. If someone sent you the page, click `Deny`. Otherwise, they could see or change your diagram.
:::

### Connect Claude Code
Copy the address in the same way, then run these commands. Click `Allow` in the browser where you turned on `AI access`.

```sh
claude mcp add --scope user --transport http no-mans-folly-remote <address>
claude mcp login no-mans-folly-remote
```

Other AI clients on your device that support remote MCP servers may work as well, but they haven't been tested.

### Connected browser
Most remote MCP servers connect an AI client to your account of a service. No-man's folly has no such account, so AI access connects it to **the browser where you clicked `Allow`**. It can reach only the tab of that browser where `AI access` is on.

- **Use Claude on another device:** The connector belongs to your Claude account, so you can also ask from other devices, such as the Claude mobile app. Claude still reads and edits the diagram in the connected browser, so keep the tab open there and the device awake.
- **Switch to another tab:** Turn on `AI access` in another tab of the same browser. You don't need to connect again.
- **Switch to another browser:** Turn on `AI access` in the new browser. Then disconnect the connector in Claude, connect it again from the new browser, and click `Allow` there. Other devices and other profiles of the same browser count as other browsers. For Claude Code, run `claude mcp logout no-mans-folly-remote`, then `claude mcp login no-mans-folly-remote`, and click `Allow` in the new browser.

If the AI client says that no diagram is open, or reads a different diagram, even though `AI access` is on, it may be connected to another browser. This also happens after you clear the site data of the browser. Connect it again in the same way as switching to another browser.

### Control the access
- AI clients can read all sheets of any diagram you open in the browser tab where `AI access` is on. It can be on in only one tab of a browser at a time.
- AI clients can edit any sheet of the diagram, and add, rename or open sheets, only while `Allow editing` is on. It's off by default.
- Turn off `AI access` to stop it for now. The AI clients can use it again when you turn it on.
- Click `Disconnect all AI apps` in `How to connect` to remove the access you allowed. The access also expires when it hasn't been used for 30 days.

See [Privacy Policy](https://no-mans-folly.com/terms/privacy-policy/#ai-access) for how your data is handled.

## Local MCP server
The server runs on your device, and the application in your browser connects to it directly. Your diagram isn't sent to the server of No-man's folly.

### Requirements
- [Node.js](https://nodejs.org/) 22 or later
- An AI client that supports local MCP servers. AI clients running only on the web or mobile devices can't use this server. Use [AI access](#ai-access) for Claude on the web.
- Google Chrome or other Chromium based browsers are recommended.
- Internet access. `npx` checks for the latest version of the server whenever it starts.

### Register the server
#### Claude Code
Run this command, then start Claude Code.

```sh
claude mcp add --scope user no-mans-folly -- npx -y no-mans-folly-mcp
```

#### Claude Desktop
1. Open `Settings...` from the `Claude` menu, and click `Edit Config` in the `Developer` tab.
2. Add `no-mans-folly` to `mcpServers` in the file.
3. Quit Claude Desktop completely, then start it again.

```json
{
  "mcpServers": {
    "no-mans-folly": {
      "command": "npx",
      "args": ["-y", "no-mans-folly-mcp"]
    }
  }
}
```

#### Other clients
Register `npx -y no-mans-folly-mcp` as a local (stdio) server. See the documentation of your client.

### Connect the application
1. Ask the AI client "Check the connection of No-man's folly". It shows the port and the token.
2. Open a diagram in [No-man's folly](https://no-mans-folly.com/).
3. Open the `AI` tab in the right panel, open `Advanced: local MCP server`, and enter the port and the token.
4. Click `Connect`. When the browser asks for permission to access other apps and services on this device or the local network, allow it.

The port and the token are saved in the browser, so you only have to click `Connect` from the next time. You need to connect again after you reload the page, the AI client restarts, or you open another workspace. Only one browser tab can be connected at a time.

:::tip
Keep the token secret. It prevents other websites and people from connecting to the server. The token shown by the AI client remains in its conversation, but it works only on your device.
:::

## What AI can do
- List all sheets, and read any sheet.
- Add sheets without switching the sheet you're viewing, and rename and open sheets.
- See any sheet as an image to check its appearance, without switching the sheet you're viewing.
- Add, update and delete shapes, texts and connectors in any sheet, without switching the sheet you're viewing.
- Arrange shapes in rows and columns with [align boxes](/shape-alignbox), and make org charts and mind maps with [trees](/shape-tree).
- Find and place [icons](/templates-icons#icons) of AWS and Google Cloud, with labels.
- Mix styles within a text, such as a bold name above a smaller role, and make bullet and numbered lists.
- Label connectors, choose line styles, line heads and where they attach, and group shapes.
- Add tables, edit their cells, insert and delete rows and columns, and connect rows to other shapes.
- Add [boards](/shape-board), add columns, lanes and cards to them, and move cards.
- Find labels that don't fit their shapes, and grow the shapes to fit them.
- Export the open sheet, or some shapes in it, as an SVG file. This is available only with the local MCP server. Files are saved in the `.no-mans-folly-mcp/exports` folder in your home folder.

For example, you can ask "Draw a sequence of the login process in No-man's folly", "Make an org chart of this team on a new sheet", "Draw an AWS architecture that resizes images uploaded to S3, with icons", "Add a row for phone numbers to the users table", "Make a kanban board for this release", "Move the login card to Done", "Fix the labels that don't fit", or "Change the color of all databases in the open sheet to blue".

### Icons
The local MCP server, or your browser when you use AI access, downloads the list of icons from the website of No-man's folly when AI searches for icons or reads a sheet having them, and downloads each icon when AI places it. This doesn't send your diagram. Icons in the diagram are saved in your workspace.

These icons are provided by third parties. Follow the terms of [AWS](https://aws.amazon.com/architecture/icons/) and [Google Cloud](https://cloud.google.com/icons) when you use them.

### Restrictions
- When AI opens a sheet, the sheet you're viewing switches to it. A sheet added by AI opens only when you ask to see it.
- In a realtime room without a workspace open, AI can't edit a sheet that isn't open if it's blank or its content can't be fetched from other members. Open the sheet first. This doesn't apply to blank sheets that AI has just added.
- AI can't delete sheets.
- AI can't change or delete locked shapes. Lock shapes you want to protect. Locked shapes can still be adjusted automatically, such as connectors following the shapes they're attached to.
- AI can add only basic shapes, text shapes, icons, tables, boards, align boxes, trees, connectors and groups. It can't add frames and other shapes, reorder columns and lanes of a board, merge cells other than the title of a table, or put shapes other than text in cells.
- AI can't add Cisco icons or images.
- Links, fonts, highlight colors, quotes and nested lists for a part of text are lost when AI rewrites the text.

## Undo changes made by AI
`Undo AI edit` appears at the bottom of the application after AI changes the open sheet. It reverts changes made by AI one by one. `Redo AI edit` applies them again. Regular undo reverts only your changes.

When AI changes a sheet that isn't open, a message appears, and the name of the sheet is marked with `AI` until you open it. Open the sheet to use `Undo AI edit`.

- When both you and AI changed the same property, your later change remains. If nothing is left to revert in a change, the previous change is reverted instead.
- Shapes added by AI are removed even if you changed them afterwards.
- The history of the open sheet is cleared when you or AI switch to another one.
- Adding and renaming sheets can't be undone.

## Troubleshooting of the local MCP server
### Failed to connect
- Make sure that the AI client is running.
- Check the port and the token again.
- Check if the browser allows the site to access the local network. You can change it in the site settings of the browser.

### The port is already in use
Only one AI client can use a port at a time, and each session of Claude Code counts as one client. Close other clients and sessions, or set another port to `FOLLY_MCP_PORT`, then enter the same port in the application.

For Claude Code, register the server again with these commands, then start Claude Code again. For Claude Desktop, add `"env": { "FOLLY_MCP_PORT": "47292" }` next to `args` in the file, then restart it.

```sh
claude mcp remove --scope user no-mans-folly
claude mcp add --scope user no-mans-folly --env FOLLY_MCP_PORT=47292 -- npx -y no-mans-folly-mcp
```

### The realtime room is disconnected
The realtime room and the local MCP server can't be used at the same time.

## Settings of the local MCP server
These environment variables are available.

| Name | Description | Default |
| --- | --- | --- |
| `FOLLY_MCP_PORT` | Port the application connects to | `47291` |
| `FOLLY_MCP_EXPORT_DIR` | Folder where SVG files are saved | `~/.no-mans-folly-mcp/exports` |
| `FOLLY_MCP_TOKEN_FILE` | File where the token is saved. Delete it and restart the AI client to renew the token. | `~/.no-mans-folly-mcp/token` |
