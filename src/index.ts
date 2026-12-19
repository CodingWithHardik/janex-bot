import { App } from "@slack/bolt";
import "dotenv/config";

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Member Joined :) <@${event.user}>`);
    }
  });

  app.event("member_left_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Member Left :( <@${event.user}>`);
    }
  });

  app.message(/^(hi|hello|hey)\b/i, async ({ message, say }) => {
    if (
      message.subtype === undefined ||
      message.subtype === "bot_message" ||
      message.subtype === "file_share" ||
      message.subtype === "thread_broadcast"
    ) {
      await say(`Hello :wave: <@${message.user}>`);
    }
  });

  await app.start(process.env.PORT || 3000);
  app.logger.info("Slack bot started");
})();
