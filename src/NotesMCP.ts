import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";

const VAULT_PATH = "C:\Users\perve\Documents";

const server = new McpServer({ name: "obsidian-vault", version: "1.0.0"});

