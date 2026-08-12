package com.org.service;

import com.org.dto.DepartmentRequest;
import com.org.dto.DepartmentResponse;
import com.org.entity.Department;
import com.org.exception.ResourceNotFoundException;
import com.org.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> findAll() {
        return departmentRepository.findAll().stream()
                .map(DepartmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DepartmentResponse> findByOrganisationId(Long organisationId) {
        return departmentRepository.findByOrganisationId(organisationId).stream()
                .map(DepartmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public DepartmentResponse findById(Long id) {
        return DepartmentResponse.from(getDepartmentOrThrow(id));
    }

    public DepartmentResponse create(DepartmentRequest request) {
        Department department = new Department();
        department.setName(request.name());
        department.setCode(request.code());
        department.setOrganisationId(request.organisationId());
        return DepartmentResponse.from(departmentRepository.save(department));
    }

    public DepartmentResponse update(Long id, DepartmentRequest request) {
        Department department = getDepartmentOrThrow(id);
        department.setName(request.name());
        department.setCode(request.code());
        department.setOrganisationId(request.organisationId());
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
