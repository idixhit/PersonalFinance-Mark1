package com.finance.personal_finance.controller;

import com.finance.personal_finance.service.ClarityBotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/claritybot")
@CrossOrigin(origins = "*")
public class ClarityBotController {

    @Autowired
    private ClarityBotService clarityBotService;

    @PostMapping("/ask")
    public ResponseEntity<Map<String, String>> ask(
            @RequestBody Map<String, String> request,
            Authentication authentication) {

        String userMessage = request.get("message");

        if (userMessage == null || userMessage.trim().isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Message cannot be empty!");
            return ResponseEntity.badRequest().body(error);
        }

        String botResponse = clarityBotService.clarify(userMessage);

        Map<String, String> response = new HashMap<>();
        response.put("message", userMessage);
        response.put("response", botResponse);

        return ResponseEntity.ok(response);
    }
}