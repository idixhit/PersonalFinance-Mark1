package com.finance.personal_finance.service;

import com.finance.personal_finance.dto.TransactionRequest;
import com.finance.personal_finance.model.Transaction;
import com.finance.personal_finance.model.User;
import com.finance.personal_finance.repository.TransactionRepository;
import com.finance.personal_finance.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private UserRepository userRepository;

    public Transaction addTransaction(TransactionRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Transaction transaction = new Transaction();
        transaction.setTitle(request.getTitle());
        transaction.setDescription(request.getDescription());
        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType().toUpperCase());
        transaction.setCategory(request.getCategory());
        transaction.setUser(user);

        return transactionRepository.save(transaction);
    }

    public List<Transaction> getAllTransactions(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return transactionRepository.findByUserIdOrderByTransactionDateDesc(user.getId());
    }

    public List<Transaction> getTransactionsByType(String email, String type) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return transactionRepository.findByUserIdAndTypeOrderByTransactionDateDesc(
                user.getId(), type.toUpperCase());
    }

    public List<Transaction> getTransactionsByCategory(String email, String category) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return transactionRepository.findByUserIdAndCategoryOrderByTransactionDateDesc(
                user.getId(), category);
    }

    public BigDecimal getTotalByType(String email, String type) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        BigDecimal total = transactionRepository.sumAmountByUserIdAndType(
                user.getId(), type.toUpperCase());
        return total != null ? total : BigDecimal.ZERO;
    }

    public void deleteTransaction(Long id, String email) {
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found!"));
        if (!transaction.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized!");
        }
        transactionRepository.deleteById(id);
    }
}