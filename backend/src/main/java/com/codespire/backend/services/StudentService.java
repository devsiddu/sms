package com.codespire.backend.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.codespire.backend.dto.StudentRequestDTO;
import com.codespire.backend.dto.StudentResponseDTO;
import com.codespire.backend.exception.ResourceNotFoundException;
import com.codespire.backend.models.Student;
import com.codespire.backend.repositores.StudentRepository;

import lombok.NonNull;

@Service
public class StudentService {

        @Autowired
        private StudentRepository repository;

        public StudentResponseDTO createStudent(@NonNull StudentRequestDTO request) {

                if (repository.existsByEmail(request.getEmail())) {
                        throw new RuntimeException("Email already exist");
                }

                Student student = Student.builder()
                                .name(request.getName())
                                .email(request.getEmail())
                                .course(request.getCourse())
                                .build();

                Student newStudent = repository.save(student);

                return StudentResponseDTO.builder()
                                .id(newStudent.getId())
                                .name(newStudent.getName())
                                .email(newStudent.getEmail())
                                .course(newStudent.getCourse())
                                .build();
        }

        public List<StudentResponseDTO> listStudents() {
                List<Student> students = repository.findAll();

                return students.stream().map(
                                student -> StudentResponseDTO.builder()
                                                .id(student.getId())
                                                .name(student.getName())
                                                .email(student.getEmail())
                                                .course(student.getCourse())
                                                .build())
                                .toList();
        }

        public StudentResponseDTO getStudentById(@NonNull Long id) {

                Student student = repository.findById(id).orElseThrow(() -> new RuntimeException("Student Not found"));

                return StudentResponseDTO.builder()
                                .id(student.getId())
                                .name(student.getName())
                                .email(student.getEmail())
                                .course(student.getCourse())
                                .build();
        }

        public StudentResponseDTO updateStudent(@NonNull Long id, @NonNull StudentRequestDTO request) {
                Student student = repository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Student not found with id : " + id));

                student.setName(request.getName());
                student.setEmail(request.getEmail());
                student.setCourse(request.getCourse());

                Student saved = repository.save(student);

                return StudentResponseDTO.builder()
                                .id(saved.getId())
                                .name(saved.getName())
                                .email(saved.getEmail())
                                .course(saved.getCourse())
                                .build();
        }

        public void deleteStudent(@NonNull Long id) {
                Student student = repository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
                repository.delete(student);
        }

        public StudentResponseDTO getStudentByEmail(String email) {

                Student student = repository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("Student not found"));

                return StudentResponseDTO.builder()
                                .id(student.getId())
                                .name(student.getName())
                                .course(student.getCourse())
                                .email(student.getEmail()).build();
        }
}
