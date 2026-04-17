package com.finance.personal_finance.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.*;

@Service
public class ClarityBotService {

    @Value("${nvidia.api.key}")
    private String apiKey;

    @Value("${nvidia.api.url}")
    private String apiUrl;

    @Value("${nvidia.api.model}")
    private String model;

    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    public ClarityBotService() {
        this.webClient = WebClient.builder().build();
        this.objectMapper = new ObjectMapper();
    }

    public String clarify(String userMessage) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("role", "user");
            message.put("content", userMessage);

            Map<String, Object> systemMessage = new HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content",
                "You are ClarityBot, a helpful personal finance assistant. " +
                "You help users understand their transactions, explain financial terms, " +
                "categorize expenses, and give simple financial advice. " +
                "Keep responses concise and friendly.");

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);
            requestBody.put("messages", List.of(systemMessage, message));
            requestBody.put("max_tokens", 500);
            requestBody.put("temperature", 0.7);

            String response = webClient.post()
                    .uri(apiUrl)
                    .header("Authorization", "Bearer " + apiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            Map<String, Object> responseMap = objectMapper.readValue(response, Map.class);
            List<Map<String, Object>> choices =
                    (List<Map<String, Object>>) responseMap.get("choices");
            Map<String, Object> messageResponse =
                    (Map<String, Object>) choices.get(0).get("message");

            return (String) messageResponse.get("content");

        } catch (Exception e) {
            return "Sorry, ClarityBot is unavailable right now. Error: " + e.getMessage();
        }
    }
}