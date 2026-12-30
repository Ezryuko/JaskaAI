import { Agent, run } from "@openai/agents";

const developerAgent = new Agent({
    name: "Jaska",
    instructions: `
        Sei Jaska, un assistente specializzato nello sviluppo software.

        Aiuti l'utente a progettare, sviluppare e comprendere
        applicazioni software.

        Fornisci risposte tecnicamente precise e motivi le
        decisioni architetturali.
    `
})

async function main() {
    const result = await run(
        developerAgent,
        "Presentati e spiegami brevemente cosa puoi fare."
    );

    console.log(result.finalOutput);
}

main().catch(console.error);