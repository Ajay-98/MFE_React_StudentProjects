package com.orgapp.student.service;

import com.orgapp.student.dto.StudentRequest;
import com.orgapp.student.dto.StudentResponse;
import com.orgapp.student.entity.Student;
import com.orgapp.student.exception.ResourceNotFoundException;
import com.orgapp.student.repository.StudentRepository;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> search(Long organisationId, Long departmentId) {
        Specification<Student> spec = Specification.where(null);
        if (organisationId != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("organisationId"), organisationId));
        }
        if (departmentId != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("departmentId"), departmentId));
        }
        return studentRepository.findAll(spec).stream()
                .map(StudentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public StudentResponse findById(Long id) {
        return StudentResponse.from(getStudentOrThrow(id));
    }

    public StudentResponse create(StudentRequest request) {
        Student student = new Student();
        applyRequest(student, request);
        return StudentResponse.from(studentRepository.save(student));
    }

    public StudentResponse update(Long id, StudentRequest request) {
        Student student = getStudentOrThrow(id);
        applyRequest(student, request);
        return StudentResponse.from(studentRepository.save(student));
    }

    public void delete(Long id) {
        Student student = getStudentOrThrow(id);
        studentRepository.delete(student);
    }

    private void applyRequest(Student student, StudentRequest request) {
        student.setFirstName(request.firstName());
        student.setLastName(request.lastName());
        student.setEmail(request.email());
        student.setOrganisationId(request.organisationId());
        student.setDepartmentId(request.departmentId());
        student.setEnrollmentDate(request.enrollmentDate());
    }

    private Student getStudentOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found: " + id));
    }
}
