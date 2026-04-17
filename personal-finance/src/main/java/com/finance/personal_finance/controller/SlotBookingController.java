package com.finance.personal_finance.controller;

import com.finance.personal_finance.dto.SlotBookingRequest;
import com.finance.personal_finance.model.SlotBooking;
import com.finance.personal_finance.service.SlotBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/slots")
@CrossOrigin(origins = "*")
public class SlotBookingController {

    @Autowired
    private SlotBookingService slotBookingService;

    @PostMapping("/book")
    public ResponseEntity<SlotBooking> bookSlot(
            @RequestBody SlotBookingRequest request,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(slotBookingService.bookSlot(request, email));
    }

    @GetMapping
    public ResponseEntity<List<SlotBooking>> getMyBookings(
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(slotBookingService.getMyBookings(email));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<SlotBooking>> getByStatus(
            @PathVariable String status,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(slotBookingService.getMyBookingsByStatus(email, status));
    }

    @PutMapping("/cancel/{id}")
    public ResponseEntity<SlotBooking> cancelBooking(
            @PathVariable Long id,
            Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(slotBookingService.cancelBooking(id, email));
    }
}
