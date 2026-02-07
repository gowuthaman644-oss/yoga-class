package com.yogacenter.controller;

import com.yogacenter.model.YogaClass;
import com.yogacenter.service.ClassService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@RequiredArgsConstructor
public class ClassController {

    private final ClassService classService;

    @GetMapping
    public ResponseEntity<List<YogaClass>> getAllClasses() {
        return ResponseEntity.ok(classService.getAllClasses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<YogaClass> getClassById(@PathVariable Long id) {
        return ResponseEntity.ok(classService.getClassById(id));
    }

    @PostMapping
    public ResponseEntity<YogaClass> createClass(@Valid @RequestBody YogaClass yogaClass) {
        return ResponseEntity.status(HttpStatus.CREATED).body(classService.createClass(yogaClass));
    }

    @PutMapping("/{id}")
    public ResponseEntity<YogaClass> updateClass(@PathVariable Long id, @Valid @RequestBody YogaClass yogaClass) {
        return ResponseEntity.ok(classService.updateClass(id, yogaClass));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClass(@PathVariable Long id) {
        classService.deleteClass(id);
        return ResponseEntity.noContent().build();
    }
}
