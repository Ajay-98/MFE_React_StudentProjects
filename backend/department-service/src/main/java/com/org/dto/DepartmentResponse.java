package com.org.dto;

import com.org.entity.Department;

import java.time.Instant;

public record DepartmentResponse(
        Long id,
        String name,
        String code,
        Long organisationId,
        Instant createdAt
) {
    public static DepartmentResponse from(Department d) {
        return new DepartmentResponse(
                d.getId(),
                d.getName(),
                d.getCode(),
                d.getOrganisationId(),
                d.getCreatedAt()
        );
    }
}
