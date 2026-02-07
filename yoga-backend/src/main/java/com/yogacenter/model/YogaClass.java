package com.yogacenter.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "yoga_classes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class YogaClass {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Class name is required")
    @Size(max = 100, message = "Name must be less than 100 characters")
    @Column(nullable = false, length = 100)
    private String name;
    
    @NotBlank(message = "Time is required")
    @Column(nullable = false, length = 20)
    private String time;
    
    @NotBlank(message = "Instructor is required")
    @Size(max = 100, message = "Instructor name must be less than 100 characters")
    @Column(nullable = false, length = 100)
    private String instructor;
    
    @NotNull(message = "Capacity is required")
    @Min(value = 1, message = "Capacity must be at least 1")
    @Column(nullable = false)
    private Integer capacity;
    
    @Column(nullable = false)
    private Integer enrolled = 0;
    
    @NotBlank(message = "Class type is required")
    @Column(nullable = false, length = 50)
    private String type; // Hatha, Vinyasa, Power, Yin, Ashtanga
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
