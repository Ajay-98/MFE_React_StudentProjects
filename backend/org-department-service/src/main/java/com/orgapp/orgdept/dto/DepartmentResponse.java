package com.orgapp.orgdept.dto;

import com.orgapp.orgdept.entity.Department;

import java.time.Instant;

public record DepartmentResponse(
        Long id,
        String name,
        String code,
        Long organisationId,
        String organisationName,
        Instant createdAt
) {
    public static DepartmentResponse from(Department d) {
        return new DepartmentResponse(
                d.getId(),
                d.getName(),
                d.getCode(),
                d.getOrganisation().getId(),
                d.getOrganisation().getName(),
                d.getCreatedAt()
        );
    }
}
