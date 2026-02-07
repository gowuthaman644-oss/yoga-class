package com.yogacenter.service;

import com.yogacenter.model.YogaClass;
import com.yogacenter.repository.ClassRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ClassService {

    private final ClassRepository classRepository;

    public List<YogaClass> getAllClasses() {
        return classRepository.findAll();
    }

    public YogaClass getClassById(Long id) {
        return classRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + id));
    }

    public YogaClass createClass(YogaClass yogaClass) {
        return classRepository.save(yogaClass);
    }

    public YogaClass updateClass(Long id, YogaClass classDetails) {
        YogaClass yogaClass = getClassById(id);
        
        yogaClass.setName(classDetails.getName());
        yogaClass.setTime(classDetails.getTime());
        yogaClass.setInstructor(classDetails.getInstructor());
        yogaClass.setCapacity(classDetails.getCapacity());
        yogaClass.setType(classDetails.getType());
        
        return classRepository.save(yogaClass);
    }

    public void deleteClass(Long id) {
        YogaClass yogaClass = getClassById(id);
        classRepository.delete(yogaClass);
    }

    public List<YogaClass> getClassesByType(String type) {
        return classRepository.findByType(type);
    }

    public List<YogaClass> getClassesByInstructor(String instructor) {
        return classRepository.findByInstructor(instructor);
    }
}
