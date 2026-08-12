package com.orgapp.orgdept.dto;

import com.orgapp.orgdept.entity.Organisation;

import java.time.Instant;

public record OrganisationResponse(
        Long id,
        String name,
        String code,
        String address,
        Instant createdAt
) {
    public static OrganisationResponse from(Organisation o) {
        return new OrganisationResponse(o.getId(), o.getName(), o.getCode(), o.getAddress(), o.getCreatedAt());
    }
}
