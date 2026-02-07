package com.yogacenter.repository;

import com.yogacenter.model.YogaClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassRepository extends JpaRepository<YogaClass, Long> {
    
    List<YogaClass> findByType(String type);
    
    List<YogaClass> findByInstructor(String instructor);
}
