import fs from "fs";
import path from "path";
import OpenAI from "openai";
import { conversationRepository } from "../repositories/conversation.repository";
import template from '../prompts/chatbot.txt'
import { llmClient } from "../llm/client";


 const aceInfo = fs.readFileSync(path.join(__dirname, "..", "prompts", "WonderWorld.md"), "utf-8")
 const instructions = template.replace('{{parkInfo}}', aceInfo)

// public interface

// type ChatResponse = {
//     id: string;
//     message: string;
// }
export const chatService = {
    async sendMessage(prompt: string, conversationId: string) {

            const previousResponseId = conversationRepository.getLastResponseId(conversationId)
            const response = await llmClient({prompt, instructions, previousResponseId})
            conversationRepository.setLastResponseId(conversationId, response.id)

            return ({id: response.id, message: response.text});
    }
}




//  const response = await client.responses.create({
//                 model: "gpt-4o-mini",
//                 instructions,
//                 max_output_tokens: 500,
//                 input: prompt,
//                 previous_response_id: conversationRepository.getLastResponseId(conversationId)
    
//             });
