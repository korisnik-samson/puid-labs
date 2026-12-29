import type { ChatMessage, Reservation } from "@/lib/assistant";

const rasaUrl = process.env.RASA_URL ?? "http://localhost:5005";

type RasaAnswer = {
    text?: string;
    buttons?: { title: string; payload: string }[];
    custom?: { messages?: ChatMessage[]; reserve?: Reservation };
};

export async function POST(request: Request) {
    const { sender, text } = await request.json();

    let answers: RasaAnswer[];
    try {
        const response = await fetch(`${rasaUrl}/webhooks/rest/webhook`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sender, message: text }),
            signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) {
            throw new Error(`Rasa answered ${response.status}`);
        }
        answers = await response.json();
    } catch {
        return Response.json({ error: "Rasa is not available" }, { status: 503 });
    }

    const messages: ChatMessage[] = [];
    let reserve: Reservation | undefined;
    for (const answer of answers) {
        if (answer.text) {
            const chips = answer.buttons?.map((button) => ({ label: button.title, send: button.payload }));
            messages.push({ from: "agent", text: answer.text, chips });
        }
        if (answer.custom?.messages) {
            messages.push(...answer.custom.messages);
        }
        if (answer.custom?.reserve) {
            reserve = answer.custom.reserve;
        }
    }

    if (messages.length === 0 && !reserve) {
        return Response.json({ error: "Rasa gave no answer" }, { status: 503 });
    }
    return Response.json({ messages, reserve });
}
