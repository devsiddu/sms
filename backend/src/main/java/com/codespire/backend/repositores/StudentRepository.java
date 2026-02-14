package com.codespire.backend.repositores;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.codespire.backend.models.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmail(String email);

    Optional<Student> findByEmail(String email);
}
