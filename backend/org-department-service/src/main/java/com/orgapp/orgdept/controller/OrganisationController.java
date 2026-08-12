package com.orgapp.orgdept.controller;

import com.orgapp.orgdept.client.StudentClient;
import com.orgapp.orgdept.dto.DepartmentResponse;
import com.orgapp.orgdept.dto.OrganisationRequest;
import com.orgapp.orgdept.dto.OrganisationResponse;
import com.orgapp.orgdept.dto.StudentResponse;
import com.orgapp.orgdept.service.DepartmentService;
import com.orgapp.orgdept.service.OrganisationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/organisations")
public class OrganisationController {

    private final OrganisationService organisationService;
    private final DepartmentService departmentService;
    private final StudentClient studentClient;

    public OrganisationController(OrganisationService organisationService,
                                   DepartmentService departmentService,
                                   StudentClient studentClient) {
        this.organisationService = organisationService;
        this.departmentService = departmentService;
        this.studentClient = studentClient;
    }

    @GetMapping
    public List<OrganisationResponse> findAll() {
        return organisationService.findAll();
    }

    @GetMapping("/{id}")
    public OrganisationResponse findById(@PathVariable Long id) {
        return organisationService.findById(id);
    }

    @GetMapping("/{id}/departments")
    public List<DepartmentResponse> departmentsForOrganisation(@PathVariable Long id) {
        return departmentService.findByOrganisationId(id);
    }

    @GetMapping("/{id}/students")
    public List<StudentResponse> studentsForOrganisation(@PathVariable Long id) {
        organisationService.findById(id);
        return studentClient.findByOrganisationId(id);
    }

    @PostMapping
    public ResponseEntity<OrganisationResponse> create(@Valid @RequestBody OrganisationRequest request) {
        OrganisationResponse created = organisationService.create(request);
        return ResponseEntity.created(URI.create("/api/organisations/" + created.id())).body(created);
    }

    @PutMapping("/{id}")
    public OrganisationResponse update(@PathVariable Long id, @Valid @RequestBody OrganisationRequest request) {
        return organisationService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        organisationService.delete(id);
    }
}
