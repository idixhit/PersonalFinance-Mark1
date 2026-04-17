package com.finance.personal_finance.controller;

import com.finance.personal_finance.dto.TransactionRequest;
import com.finance.personal_finance.model.Transaction;
import com.finance.personal_finance.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping
    public ResponseEntity<Transaction> addTransaction(
            @RequestBody TransactionRequest request,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.addTransaction(request, email));
    }

    @GetMapping
    public ResponseEntity<List<Transaction>> getAllTransactions(
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.getAllTransactions(email));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Transaction>> getByType(
            @PathVariable String type,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.getTransactionsByType(email, type));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Transaction>> getByCategory(
            @PathVariable String category,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.getTransactionsByCategory(email, category));
    }

    @GetMapping("/summary")
    public ResponseEntity<?> getSummary(Authentication authentication) {
        String email = authentication.getName();
        BigDecimal totalIncome = transactionService.getTotalByType(email, "INCOME");
        BigDecimal totalExpense = transactionService.getTotalByType(email, "EXPENSE");
        BigDecimal balance = totalIncome.subtract(totalExpense);

        return ResponseEntity.ok(new java.util.HashMap<String, Object>() {{
            put("totalIncome", totalIncome);
            put("totalExpense", totalExpense);
            put("balance", balance);
        }});
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTransaction(
            @PathVariable Long id,
            Authentication authentication) {
        String email = authentication.getName();
        transactionService.deleteTransaction(id, email);
        return ResponseEntity.ok("Transaction deleted successfully!");
    }
}