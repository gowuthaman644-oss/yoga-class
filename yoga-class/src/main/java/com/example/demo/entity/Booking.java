package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private YogaClass yogaClass;

    private LocalDateTime bookingTime;
    
    // Status could be CONFIRMED, CANCELLED, etc.
    private String status; 
}
