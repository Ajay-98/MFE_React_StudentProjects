package com.orgapp.orgdept.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record DepartmentRequest(

        @NotBlank(message = "name is required")
        @Size(max = 150)
        String name,

        @NotBlank(message = "code is required")
        @Size(max = 30)
        String code,

        @NotNull(message = "organisationId is required")
        Long organisationId
) {}
