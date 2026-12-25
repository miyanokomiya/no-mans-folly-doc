# AI clients (MCP)

:::warning Experimental
This functionality is experimental. Its behavior may change.
:::

AI clients such as Claude Code and Claude Desktop can read and edit the diagram you're opening via the local MCP server.

The server runs on your device, and the application in your browser connects to it directly. Your diagram isn't sent to the server of No-man's folly. However, **AI clients send what they read to their AI models**.

## Requirements
- [Node.js](https://nodejs.org/) 22 or later
- An AI client that supports local MCP servers. AI clients running only on the web or mobile devices can't use this functionality.
- Google Chrome or other Chromium based browsers are recommended.
- Internet access. `npx` checks for the latest version of the server whenever it starts.

## Register the server
### Claude Code
Run this command, then start Claude Code.

```sh
claude mcp add --scope user no-mans-folly -- npx -y no-mans-folly-mcp
```

### Claude Desktop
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

### Other clients
Register `npx -y no-mans-folly-mcp` as a local (stdio) server. See the documentation of your client.

## Connect the application
1. Ask the AI client "Check the connection of No-man's folly". It shows the port and the token.
2. Open a diagram in [No-man's folly](https://no-mans-folly.com/).
3. Open the `MCP` tab in the right panel, and enter the port and the token in `Local MCP server`.
4. Click `Connect`. When the browser asks for permission to access other apps and services on this device or the local network, allow it.

The port and the token are saved in the browser, so you only have to click `Connect` from the next time. You need to connect again after you reload the page, the AI client restarts, or you open another workspace. Only one browser tab can be connected at a time.

:::tip
Keep the token secret. It prevents other websites and people from connecting to the server. The token shown by the AI client remains in its conversation, but it works only on your device.
:::

## What AI can do
- List all sheets, and read any sheet.
- Add, rename and open sheets.
- See the open sheet as an image to check its appearance.
- Add, update and delete shapes, texts and connectors in the open sheet.
- Arrange shapes in rows and columns with [align boxes](/shape-alignbox), and make org charts and mind maps with [trees](/shape-tree).
- Find and place [icons](/templates-icons#icons) of AWS and Google Cloud, with labels.
- Mix styles within a text, such as a bold name above a smaller role, and make bullet and numbered lists.
- Label connectors, choose line styles, line heads and where they attach, and group shapes.
- Add tables, edit their cells, insert and delete rows and columns, and connect rows to other shapes.
- Find labels that don't fit their shapes, and grow the shapes to fit them.
- Export the open sheet, or some shapes in it, as an SVG file. Files are saved in the `.no-mans-folly-mcp/exports` folder in your home folder.

For example, you can ask "Draw a sequence of the login process in No-man's folly", "Make an org chart of this team on a new sheet", "Draw an AWS architecture that resizes images uploaded to S3, with icons", "Add a row for phone numbers to the users table", "Fix the labels that don't fit", or "Change the color of all databases in the open sheet to blue".

### Icons
The local MCP server downloads the list of icons from the website of No-man's folly when AI searches for icons or reads a sheet having them, and downloads each icon when AI places it. This doesn't send your diagram. Icons in the diagram are saved in your workspace.

These icons are provided by third parties. Follow the terms of [AWS](https://aws.amazon.com/architecture/icons/) and [Google Cloud](https://cloud.google.com/icons) when you use them.

### Restrictions
- AI can edit only the open sheet. It switches the sheet you're viewing when it opens or adds another one.
- AI can't delete sheets.
- AI can't change or delete locked shapes. Lock shapes you want to protect. Locked shapes can still be adjusted automatically, such as connectors following the shapes they're attached to.
- AI can add only basic shapes, text shapes, icons, tables, align boxes, trees, connectors and groups. It can't add frames, boards and other shapes, merge cells other than the title of a table, or put shapes other than text in cells.
- AI can't add Cisco icons or images.
- Links, fonts, highlight colors, quotes and nested lists for a part of text are lost when AI rewrites the text.

## Undo changes made by AI
`Undo AI edit` appears at the bottom of the application after AI changes the sheet. It reverts changes made by AI one by one. `Redo AI edit` applies them again. Regular undo reverts only your changes.

- When both you and AI changed the same property, your later change remains. If nothing is left to revert in a change, the previous change is reverted instead.
- Shapes added by AI are removed even if you changed them afterwards.
- The history is cleared when you or AI switch sheets.
- Adding and renaming sheets can't be undone.

## Troubleshooting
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

## Settings
These environment variables are available.

| Name | Description | Default |
| --- | --- | --- |
| `FOLLY_MCP_PORT` | Port the application connects to | `47291` |
| `FOLLY_MCP_EXPORT_DIR` | Folder where SVG files are saved | `~/.no-mans-folly-mcp/exports` |
| `FOLLY_MCP_TOKEN_FILE` | File where the token is saved. Delete it and restart the AI client to renew the token. | `~/.no-mans-folly-mcp/token` |
