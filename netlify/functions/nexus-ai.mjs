
export default async (request) => {
    if (request.method !== "POST") {
        return new Response(
            JSON.stringify({ error: "Method not allowed" }),
            {
                status: 405,
                headers: { "Content-Type": "application/json" }
            }
        );
    }

    try {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            throw new Error("API key is not configured.");
        }

        const body = await request.json();
        const message = body.message;

        if (typeof message !== "string" || !message.trim()) {
            return Response.json(
                { error: "Please enter a message." },
                { status: 400 }
            );
        }

        if (message.length > 4000) {
            return Response.json(
                { error: "Message is too long." },
                { status: 400 }
            );
        }

        const aiResponse = await fetch(
            "https://api.openai.com/v1/responses",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "gpt-4.1-mini",
                    instructions:
                        "You are NEXUS, a helpful intelligent technology assistant. Be clear, honest, and concise. Never claim to control devices or access information you do not have.",
                    input: message,
                    max_output_tokens: 500
                })
            }
        );

        const data = await aiResponse.json();

        if (!aiResponse.ok) {
            return Response.json(
                { error: "The AI service could not process your request." },
                { status: 502 }
            );
        }

        const reply = (data.output || [])
            .flatMap(item => item.content || [])
            .filter(item => item.type === "output_text")
            .map(item => item.text)
            .join("\n");

        return Response.json({ reply });

    } catch (error) {
        return Response.json(
            { error: "NEXUS could not process your request." },
            { status: 500 }
        );
    }
};
