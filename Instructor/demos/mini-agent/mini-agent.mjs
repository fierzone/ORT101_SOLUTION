// mini-agent.mjs – a coding agent in ~60 lines (Session 3 live demo)
// Shows the core loop: LLM + tools + loop + state (the conversation).
// Setup:  npm init -y && npm pkg set type=module && npm install @anthropic-ai/sdk
// Run:    ANTHROPIC_API_KEY=... node mini-agent.mjs      (key from the instructor, never commit it)
import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5"; // update to a current model name

// 1) TOOLS: plain functions + a JSON schema the model can read
const tools = {
  list_files: {
    description: "List files in a directory (relative to the current folder).",
    input_schema: { type: "object", properties: { dir: { type: "string" } }, required: ["dir"] },
    run: ({ dir }) => fs.readdirSync(path.resolve(dir)).join("\n"),
  },
  read_file: {
    description: "Read a text file.",
    input_schema: { type: "object", properties: { file: { type: "string" } }, required: ["file"] },
    run: ({ file }) => fs.readFileSync(path.resolve(file), "utf8"),
  },
  write_file: {
    description: "Create or overwrite a text file with the given content.",
    input_schema: {
      type: "object",
      properties: { file: { type: "string" }, content: { type: "string" } },
      required: ["file", "content"],
    },
    run: ({ file, content }) => (fs.writeFileSync(path.resolve(file), content), `Wrote ${file}`),
  },
};
const toolSpecs = Object.entries(tools).map(([name, t]) => ({
  name, description: t.description, input_schema: t.input_schema,
}));

// 2) STATE: the conversation history
const messages = [];
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// 3) LOOP: user → model → (tool calls → results → model)* → answer
while (true) {
  const user = await rl.question("\nyou> ");
  if (user.trim() === "exit") break;
  messages.push({ role: "user", content: user });

  while (true) {
    const res = await client.messages.create({
      model: MODEL, max_tokens: 2048, tools: toolSpecs, messages,
      system: "You are a small coding agent. Use the tools to inspect and edit files. Be concise.",
    });
    messages.push({ role: "assistant", content: res.content });

    for (const block of res.content) if (block.type === "text") console.log(`agent> ${block.text}`);
    if (res.stop_reason !== "tool_use") break; // no more tools needed → back to the user

    const results = [];
    for (const block of res.content) {
      if (block.type !== "tool_use") continue;
      console.log(`  [tool] ${block.name}(${JSON.stringify(block.input)})`);
      // A real agent asks the human for permission here before write_file!
      let output;
      try { output = String(tools[block.name].run(block.input)); }
      catch (e) { output = `Error: ${e.message}`; }
      results.push({ type: "tool_result", tool_use_id: block.id, content: output });
    }
    messages.push({ role: "user", content: results });
  }
}
rl.close();
