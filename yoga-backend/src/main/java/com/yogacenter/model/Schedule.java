package com.yogacenter.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "schedule")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Schedule {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotNull(message = "Class ID is required")
    @Column(name = "class_id", nullable = false)
    private Long classId;
    
    @NotBlank(message = "Day of week is required")
    @Column(name = "day_of_week", nullable = false, length = 20)
    private String dayOfWeek; // Monday, Tuesday, etc.
    
    @Column(length = 50)
    private String room; // Studio A, Studio B, etc.
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id", insertable = false, updatable = false)
    private YogaClass yogaClass;
}
