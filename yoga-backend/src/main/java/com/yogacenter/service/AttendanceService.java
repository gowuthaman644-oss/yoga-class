package com.yogacenter.service;

import com.yogacenter.model.Attendance;
import com.yogacenter.model.Member;
import com.yogacenter.model.YogaClass;
import com.yogacenter.repository.AttendanceRepository;
import com.yogacenter.repository.ClassRepository;
import com.yogacenter.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final MemberRepository memberRepository;
    private final ClassRepository classRepository;

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    public List<Attendance> getMemberAttendance(Long memberId) {
        return attendanceRepository.findByMemberId(memberId);
    }

    public Attendance checkIn(Long memberId, Long classId) {
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));
        
        YogaClass yogaClass = classRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        if (yogaClass.getEnrolled() >= yogaClass.getCapacity()) {
            throw new RuntimeException("Class is full");
        }

        Attendance attendance = new Attendance();
        attendance.setMemberId(memberId);
        attendance.setClassId(classId);
        attendance.setAttendanceDate(LocalDate.now());
        
        // Increment enrollment
        yogaClass.setEnrolled(yogaClass.getEnrolled() + 1);
        classRepository.save(yogaClass);
        
        return attendanceRepository.save(attendance);
    }
    
    public long getTodayAttendanceCount() {
        return attendanceRepository.countByDateRange(LocalDate.now(), LocalDate.now());
    }
}
