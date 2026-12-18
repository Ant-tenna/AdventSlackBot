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
    steps: "Mix it all in a bowl, pour it on a hot pan and spread it and make it thin, not fat like pancakes, thin like crepes.Annd done!",
    },
    {
    name: "Mug cake",
    ingredients: ["4 tbsp flour", "2 tbsp sugar", "2 tbsp cocoa powder", "3 tbsp milk", "1 tbsp oil"],
    steps: "Mix everything in a mug and microwave for about 90 seconds! And done!",
    },
    {
    name: "Chocolate-covered strawberries",
    ingredients: ["Strawberries", "Dark or milk chocolate or white chocolate"],
    steps: "Melt the chocolate, dip the strawberries and let them cool on baking paper! And there you go!",
    },
    {
        name: "Mini Donuts",
        ingredients: ["400 g all-purpose flour", "180 g white sugar", "2 eggs", "60 ml oil", "300 ml milk", "7.5 g baking powder","Melted chocolate or white chocolate (for topping)", "Sprinkles!!!"],
        steps: "Whisk the eggs with the sugar until foamy, add the vanilla and oil, alternate adding the milk and dry ingredients until smooth, transfer to a squeeze bottle, pipe into a mini donut maker, cook for about 1 minute per side, remove, let cool completely, and top with melted chocolate and sprinkles.ANNND DONE!"
    },
    {
        name: "Crumbl-Style Cookies",
        ingredients: ["240 g margarine or butter", "140 g brown sugar", "70 g white sugar", "1.5 eggs", "425 g all-purpose flour", "5 g cornstarch", "4 g baking powder", "3 g baking soda", "3.5 g salt", "vanilla", "Chocolate chips!"],
        steps: "Mix the margarine or butter with both sugars until well combined, add the eggs (or egg) and vanilla extract until incorporated, fold in the dry ingredients and chocolate chips to form the dough, portion into balls, freeze, and bake for about 20 minutes (adjust oven temperature as needed for your oven). And doneee"
    },
        {
        name: "Cocadas",
        ingredients: ["1/4 pack soda crackers or sweet tea biscuits (galletas de vino)", "75 g manjar (dulce de leche)", "Shredded coconut (for coating)"],
        steps: "Crush the crackers or biscuits into a fine powder, mix with the manjar until a dough forms, roll into small balls, and coat with shredded coconut. Andd done"
    },
        {
        name: "Alfajores",
        ingredients: ["62.5 g margarine", "62.5 g sugar", "50 ml warm water", "2.5 g unsweetened cocoa powder", "2.5 g baking soda (no baking powder)", "250 g fine pastry/cake flour", "0.5 tbsp dulce de leche (for the dough)", "Extra dulce de leche (for filling)"],
        steps: "Cream the margarine and sugar until frothy, mix in the dulce de leche, add the warm water (it is very common for the mixture to curdle/separate at this stage), fold in the dry ingredients until combined, rest the dough for 30 minutes, roll out and cut ~6 cm rounds (about 20 rounds), bake at 180 °C (356 °F) for about 10 minutes, and once cooled pair and fill with dulce de leche. Andd done"
    },
    {
        name: "This is not a recipe",
        ingredients: ["idk", "what else", "to put"],
        steps: "Soo,, yeahhhhh, hope youre not that hungri tho, so sorry this aint a recipe. ANNDDD DONE!!"
    }
];

function randomRecipe(): Recipe{
    return recipes[Math.floor(Math.random()* recipes.length)]!;
}

function recipeFinal(r: Recipe): string {
    return [
        `Are you hungry? Try this recipe!: \n ── ⟡ ˙${r.name}   ̟ ⊹`,
        ...r.ingredients.map((i) => `- ${i}`),
       `⋮ ♯;  ⤷ ${r.steps},.ᐟ` 
    ].join("\n");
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
        await say(recipeFinal(randomRecipe()));
    }
    });
    await app.start((process.env.PORT) || 3000);

    app.logger.info('workin');
})();
