import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import "dotenv/config";
import fs from "fs/promises";
import path from "path";

const VAULT_PATH = process.env.VAULT_PATH;
if (!VAULT_PATH) {
  console.error("VAULT_PATH environment variable is not set");
  process.exit(1);
}

const server = new McpServer({ name: "obsidian-vault", version: "1.0.0"});

server.registerTool(
    "read_note",
    {
        title: "Read Note",
        description: "Reads the contents of a note from it's path relative to the vault",
        inputSchema: { notePath: z.string() }
    },
    async ({ notePath }) => {
        const fullPath = path.join(VAULT_PATH, notePath)
        const content = await fs.readFile(fullPath, "utf-8");
        return { content: [{ type: "text", text: content }] };
    }
);

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Obsidian MCP server running on stdio");
}

main().catch((err) => {
    console.error("Fatal error starting server:", err);
    process.exit(1);
});