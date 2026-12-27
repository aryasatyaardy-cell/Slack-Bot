import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,

    receiver,
    deferInitialization: true,
});


// (async () => {
app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`<@${event.user}>  whalecome to my channel!`)
    }
})



//     await app.start(process.env.PORT || 3000);

//     app.logger.info('Whalecome is running!')
// })();


app.message(/^(Whale?|whale?).*/, async ({ context, say }) => {
    // RegExp matches are inside of context.matches
    const greeting = context.matches[0];

    await say(`"Whales do not sing because they have an answer, they sing because they have a song." — Gregory Colbert`);
});

// app.message(/^(Whale?).*/, async ({ context, say }) => {
//   const greeting = context.matches[0];

//   await say(`${greeting}, *Whale noises*`);
// });


app.command('/whalecome', async ({ command, ack, respond }) => {
    // Acknowledge the command right away (must happen within 3 seconds)
    await ack();

    await respond({
        response_type: 'in_channel',
        text: 'why r u summoning me for?',
    });

    await new Promise((resolve) => setTimeout(resolve, 2000));

    await respond({
        response_type: 'in_channel',
        text: 'im going back to bed',
    });
});

export default { fetch: receiver.fetch };