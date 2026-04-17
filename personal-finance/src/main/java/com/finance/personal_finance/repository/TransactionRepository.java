package com.finance.personal_finance.repository;

import com.finance.personal_finance.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByUserIdOrderByTransactionDateDesc(Long userId);

    List<Transaction> findByUserIdAndTypeOrderByTransactionDateDesc(Long userId, String type);

    List<Transaction> findByUserIdAndCategoryOrderByTransactionDateDesc(Long userId, String category);

    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.user.id = ?1 AND t.type = ?2")
    java.math.BigDecimal sumAmountByUserIdAndType(Long userId, String type);
}
