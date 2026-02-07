package com.yogacenter.controller;

import com.yogacenter.model.Attendance;
import com.yogacenter.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @GetMapping
    public ResponseEntity<List<Attendance>> getAllAttendance() {
        return ResponseEntity.ok(attendanceService.getAllAttendance());
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Attendance>> getMemberAttendance(@PathVariable Long memberId) {
        return ResponseEntity.ok(attendanceService.getMemberAttendance(memberId));
    }

    @PostMapping("/checkin")
    public ResponseEntity<Attendance> checkIn(@RequestBody Map<String, Long> request) {
        Long memberId = request.get("memberId");
        Long classId = request.get("classId");
        return ResponseEntity.ok(attendanceService.checkIn(memberId, classId));
    }
    
    @GetMapping("/stats/today")
    public ResponseEntity<Long> getTodayAttendanceCount() {
        return ResponseEntity.ok(attendanceService.getTodayAttendanceCount());
    }
}
