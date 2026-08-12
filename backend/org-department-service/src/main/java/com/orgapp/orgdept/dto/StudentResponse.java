package com.orgapp.orgdept.dto;

import java.time.LocalDate;

/**
 * Mirrors the response shape returned by student-service.
 * org-department-service never persists student data; it only relays
 * what it fetches live from student-service via WebClient.
 */
public record StudentResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        Long organisationId,
        Long departmentId,
        LocalDate enrollmentDate
) {}
