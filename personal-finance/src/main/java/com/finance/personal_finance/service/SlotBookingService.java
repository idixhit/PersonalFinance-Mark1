package com.finance.personal_finance.service;

import com.finance.personal_finance.dto.SlotBookingRequest;
import com.finance.personal_finance.model.SlotBooking;
import com.finance.personal_finance.model.User;
import com.finance.personal_finance.repository.SlotBookingRepository;
import com.finance.personal_finance.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SlotBookingService {

    @Autowired
    private SlotBookingRepository slotBookingRepository;

    @Autowired
    private UserRepository userRepository;

    public SlotBooking bookSlot(SlotBookingRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        boolean slotTaken = slotBookingRepository
                .existsByBookingDateAndBookingTime(
                        request.getBookingDate(), request.getBookingTime());

        if (slotTaken) {
            throw new RuntimeException("This slot is already booked. Please choose another time.");
        }

        SlotBooking booking = new SlotBooking();
        booking.setServiceType(request.getServiceType());
        booking.setBookingDate(request.getBookingDate());
        booking.setBookingTime(request.getBookingTime());
        booking.setNotes(request.getNotes());
        booking.setUser(user);

        return slotBookingRepository.save(booking);
    }

    public List<SlotBooking> getMyBookings(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return slotBookingRepository.findByUserIdOrderByBookingDateDesc(user.getId());
    }

    public List<SlotBooking> getMyBookingsByStatus(String email, String status) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return slotBookingRepository.findByUserIdAndStatusOrderByBookingDateDesc(
                user.getId(), status.toUpperCase());
    }

    public SlotBooking cancelBooking(Long id, String email) {
        SlotBooking booking = slotBookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        if (!booking.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized!");
        }

        booking.setStatus("CANCELLED");
        return slotBookingRepository.save(booking);
    }
}