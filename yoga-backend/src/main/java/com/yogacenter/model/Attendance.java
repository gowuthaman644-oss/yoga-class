package com.yogacenter.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Attendance {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotNull(message = "Member ID is required")
    @Column(name = "member_id", nullable = false)
    private Long memberId;
    
    @NotNull(message = "Class ID is required")
    @Column(name = "class_id", nullable = false)
    private Long classId;
    
    @NotNull(message = "Attendance date is required")
    @Column(name = "attendance_date", nullable = false)
    @JsonProperty("date")
    private LocalDate attendanceDate;
    
    @Column(name = "status")
    private String status = "Present";
    
    @CreationTimestamp
    @Column(name = "check_in_time", updatable = false)
    private LocalDateTime checkInTime;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "member_id", insertable = false, updatable = false)
    private Member member;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "class_id", insertable = false, updatable = false)
    @JsonProperty("classItem")
    private YogaClass yogaClass;
}
