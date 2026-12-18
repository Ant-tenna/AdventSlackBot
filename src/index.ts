import { App } from "@slack/bolt";
import { config } from "dotenv";
import { error } from "node:console";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

type Recipe = {
    name: string; 
    ingredients: string[]; 
    steps: string; 
};

const recipes: Recipe[] = [
    {
    name: "Panqueque (thin, like a crepe)",
    ingredients: ["2 cups of milk", "2 eggs", "1 and a half cups of flour", "1 spoon of oil", "Optional: a lil bit of vanilla"],
    steps: "Mix it all in a bowl, pour it on a hot pan and spread it and make it thin, not fat like pancakes, thin like crepes.",
    },
    {
    name: "Mug cake",
    ingredients: ["4 tbsp flour", "2 tbsp sugar", "2 tbsp cocoa powder", "3 tbsp milk", "1 tbsp oil"],
    steps: "Mix everything in a mug and microwave for about 90 seconds.",
    },
    {
    name: "Chocolate-covered strawberries",
    ingredients: ["Strawberries", "Dark or milk chocolate"],
    steps: "Melt the chocolate, dip the strawberries and let them cool on baking paper.",
    },
    {
        name: "Mini Donuts",
        ingredients: ["milk"],
        steps: "mammamam"
    },
    {
        name: "This is not a recipe",
        ingredients: ["idk", "what else", "to put"],
        steps: "Soo,, yeahhhhh, hope youre not that hungri tho, so sorry this aint a recipe"
    }
];

function randomRecipe(): Recipe{
    return recipes[Math.floor(Math.random()* recipes.length)]!;
}

( async () => {

    app.event("member_joined_channel", async({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say (`Welcome to the channel! <@${event.user}>`)
        }
    });

    app.message(/\b(hello|hi|hey|food)\b/i, async({message, client, logger}) =>{
    try {
        if (message.subtype === undefined || message.subtype === 'bot_message'){
            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: 'cake'
            });
        }
    }
    catch (error){
        logger.error(error);
    }
    });



    app.message(/\b(hungry|recipe|sweet)\b/i, async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(randomRecipe());
    }
    });
    await app.start((process.env.PORT) || 3000);

    app.logger.info('workin');
})();
