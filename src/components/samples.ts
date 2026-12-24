/** `import` in a .js file needs the project to be set to ES modules. */
export const INSTALL = `npm init -y
npm pkg set type=module
npm install ferrovyn.js`;

export const BOT = `import { Client } from "ferrovyn.js";

const client = new Client({ keysPath: "bot-keys.json" });

client.on("error", (err) => console.error(err.message));

client.once("ready", async () => {
  await client.application.commands.set([
    { name: "ping", description: "Check the bot is alive" },
  ]);
});

client.on("interactionCreate", async (interaction) => {
  if (interaction.commandName === "ping") {
    await interaction.reply("pong");
  }
});

await client.login(process.env.FERROVYN_BOT_TOKEN);`;

export const WEBHOOK = `fetch(process.env.FERROVYN_WEBHOOK, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    username: "Release bot",
    content: "**v2.4** is out",
  }),
}).then(async (res) => {
  if (!res.ok) throw new Error(await res.text());
});`;
