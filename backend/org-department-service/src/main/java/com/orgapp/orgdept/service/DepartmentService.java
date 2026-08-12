package com.orgapp.orgdept.service;

import com.orgapp.orgdept.dto.DepartmentRequest;
import com.orgapp.orgdept.dto.DepartmentResponse;
import com.orgapp.orgdept.entity.Department;
import com.orgapp.orgdept.entity.Organisation;
import com.orgapp.orgdept.exception.ResourceNotFoundException;
import com.orgapp.orgdept.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final OrganisationService organisationService;

    public DepartmentService(DepartmentRepository departmentRepository, OrganisationService organisationService) {
        this.departmentRepository = departmentRepository;
        this.organisationService = organisationService;
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> findAll() {
        return departmentRepository.findAll().stream()
                .map(DepartmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> findByOrganisationId(Long organisationId) {
        organisationService.getOrganisationOrThrow(organisationId);
        return departmentRepository.findByOrganisationId(organisationId).stream()
                .map(DepartmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public DepartmentResponse findById(Long id) {
        return DepartmentResponse.from(getDepartmentOrThrow(id));
    }

    public DepartmentResponse create(DepartmentRequest request) {
        Organisation organisation = organisationService.getOrganisationOrThrow(request.organisationId());
        Department department = new Department();
        department.setName(request.name());
        department.setCode(request.code());
        department.setOrganisation(organisation);
        return DepartmentResponse.from(departmentRepository.save(department));
    }

    public DepartmentResponse update(Long id, DepartmentRequest request) {
        Department department = getDepartmentOrThrow(id);
        Organisation organisation = organisationService.getOrganisationOrThrow(request.organisationId());
        department.setName(request.name());
        department.setCode(request.code());
        department.setOrganisation(organisation);
        return DepartmentResponse.from(departmentRepository.save(department));
    }

    public void delete(Long id) {
        Department department = getDepartmentOrThrow(id);
        departmentRepository.delete(department);
    }

    Department getDepartmentOrThrow(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + id));
    }
}
