import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";

const VAULT_PATH = "C:\\Users\\perve\\Documents\\Notes\\GeneralNotes";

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