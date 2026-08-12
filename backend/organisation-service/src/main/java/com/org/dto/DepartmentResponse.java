package com.org.dto;

import java.time.Instant;

public record DepartmentResponse(
        Long id,
        String name,
        String code,
        Long organisationId,
        Instant createdAt
) {
}
