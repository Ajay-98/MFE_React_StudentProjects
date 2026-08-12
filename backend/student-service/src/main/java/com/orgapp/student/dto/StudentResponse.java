package com.orgapp.student.dto;

import com.orgapp.student.entity.Student;

import java.time.LocalDate;

public record StudentResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        Long organisationId,
        Long departmentId,
        LocalDate enrollmentDate
) {
    public static StudentResponse from(Student s) {
        return new StudentResponse(
                s.getId(), s.getFirstName(), s.getLastName(), s.getEmail(),
                s.getOrganisationId(), s.getDepartmentId(), s.getEnrollmentDate()
        );
    }
}
