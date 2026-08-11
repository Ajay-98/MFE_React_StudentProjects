package com.orgapp.orgdept.repository;

import com.orgapp.orgdept.entity.Organisation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrganisationRepository extends JpaRepository<Organisation, Long> {
    boolean existsByCode(String code);
}
