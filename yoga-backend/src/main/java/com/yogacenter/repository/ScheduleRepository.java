package com.yogacenter.repository;

import com.yogacenter.model.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    
    List<Schedule> findByDayOfWeek(String dayOfWeek);
    
    List<Schedule> findByClassId(Long classId);
}
