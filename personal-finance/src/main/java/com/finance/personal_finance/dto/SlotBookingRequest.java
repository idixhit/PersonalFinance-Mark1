package com.finance.personal_finance.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class SlotBookingRequest {
    private String serviceType;
    private LocalDate bookingDate;
    private LocalTime bookingTime;
    private String notes;

    public String getServiceType() { return serviceType; }
    public void setServiceType(String serviceType) { this.serviceType = serviceType; }

    public LocalDate getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDate bookingDate) { this.bookingDate = bookingDate; }

    public LocalTime getBookingTime() { return bookingTime; }
    public void setBookingTime(LocalTime bookingTime) { this.bookingTime = bookingTime; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}