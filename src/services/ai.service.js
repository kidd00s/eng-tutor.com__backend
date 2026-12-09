import { aiConfig } from "../config/ai.config.js";
import { AppError } from "../errors/create.error.js";

const AiService = {

    async generateArticle(theme) {
        try {

            const newArticle = {
                theme,
                title: theme.name,
                slug: "slug-1",
                description: "descr-1",
                timeToRead: 500
            }

            if (!aiConfig.DEEPSEEK_API_URL || !aiConfig.DEEPSEEK_API_KEY) throw new AppError("Силка або ключ не передані", 500)


            let requestBody = {
                model: aiConfig.models.easy,
                messages: [
                    {
                        role: "system",
                        content: aiConfig.prompts.systemPrompt
                    },
                    {
                        role: "user",
                        content: typeof theme === "object" ? JSON.stringify(theme) : theme
                    }
                ],
                temperature: 0.7,
                max_tokens: 3000
            }

            const rawContent = await fetch(aiConfig.DEEPSEEK_API_URL, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${aiConfig.DEEPSEEK_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestBody)
            })

            console.log(rawContent)

            let data = await rawContent.json()

            if (!rawContent.ok) throw new AppError("Запит до АІ не правильний", 500)

            const content = data?.choices?.[0]?.message?.content?.trim()

            if (!content) throw new AppError("Фінальний результат не переданий", 500)

            
            const result = {
                theme,
                title: theme.name,
                content: content,
                timeToRead: Math.floor(content.length / 800 * 60)
            }

            console.log(`[generateArticle]: ${result.theme}`)



            return content

        } catch (err) {
            console.error('[AiService] real error:', err?.status, err?.message, err);
            return null;
        }
    }

}

export { AiService }