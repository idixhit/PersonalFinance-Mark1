package com.finance.personal_finance.repository;

import com.finance.personal_finance.model.SlotBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface SlotBookingRepository extends JpaRepository<SlotBooking, Long> {

    List<SlotBooking> findByUserIdOrderByBookingDateDesc(Long userId);

    List<SlotBooking> findByUserIdAndStatusOrderByBookingDateDesc(Long userId, String status);

    boolean existsByBookingDateAndBookingTime(LocalDate date, java.time.LocalTime time);
}