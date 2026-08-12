package com.orgapp.orgdept.repository;

import com.orgapp.orgdept.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
    List<Department> findByOrganisationId(Long organisationId);
}
