package com.codespire.backend.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.codespire.backend.dto.ApiResponse;
import com.codespire.backend.dto.StudentRequestDTO;
import com.codespire.backend.dto.StudentResponseDTO;
import com.codespire.backend.services.StudentService;

import jakarta.validation.Valid;

@RestController
@Validated
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://lacalhost:5173")
public class StudentController {

    @Autowired
    private StudentService service;

    @GetMapping("/greeting")
    public ResponseEntity<Map<String, String>> sayHello() {
        Map<String, String> map = new HashMap<>();
        map.put("message", "Hello dev");

        return ResponseEntity.ok(map);
    }

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<StudentResponseDTO>> addStudent(@Valid @RequestBody StudentRequestDTO request) {
        StudentResponseDTO student = service.createStudent(request);

        ApiResponse<StudentResponseDTO> response = new ApiResponse<>(true, "Student Created!",
                student);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<StudentResponseDTO>>> listStudents() {

        List<StudentResponseDTO> students = service.listStudents();

        ApiResponse<List<StudentResponseDTO>> response = new ApiResponse<>(true, "Students fetched successfully",
                students);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id:\\d+}")
    public ResponseEntity<ApiResponse<StudentResponseDTO>> getStudentById(@PathVariable("id") Long id) {

        StudentResponseDTO student = service.getStudentById(id);

        ApiResponse<StudentResponseDTO> response = new ApiResponse<StudentResponseDTO>(true, "Student Found", student);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<StudentResponseDTO>> updateStudent(@PathVariable("id") Long id,
            @Valid @RequestBody StudentRequestDTO request) {

        StudentResponseDTO student = service.updateStudent(id, request);

        ApiResponse<StudentResponseDTO> response = new ApiResponse<StudentResponseDTO>(true, "Student Updated",
                student);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable("id") Long id) {
        service.deleteStudent(id);

        ApiResponse<Void> response = new ApiResponse<Void>(true, "Student Deleted!", null);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/find")
    public ResponseEntity<ApiResponse<StudentResponseDTO>> getStudentByEmail(@RequestParam("email") String email) {
        StudentResponseDTO student = service.getStudentByEmail(email);

        ApiResponse<StudentResponseDTO> response = new ApiResponse<StudentResponseDTO>(true, "Student Found", student);

        return ResponseEntity.ok(response);
    }
}
