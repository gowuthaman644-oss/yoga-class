package com.example.demo.controller;

import com.example.demo.entity.YogaClass;
import com.example.demo.repository.YogaClassRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(origins = "*")
public class YogaClassController {

    private final YogaClassRepository yogaClassRepository;

    public YogaClassController(YogaClassRepository yogaClassRepository) {
        this.yogaClassRepository = yogaClassRepository;
    }

    @GetMapping
    public List<YogaClass> getAllClasses() {
        return yogaClassRepository.findAll();
    }

    @PostMapping
    public YogaClass createClass(@RequestBody YogaClass yogaClass) {
        return yogaClassRepository.save(yogaClass);
    }
}
