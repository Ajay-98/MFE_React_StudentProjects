package com.org.controller;

import com.org.client.DepartmentWebClient;
import com.org.dto.DepartmentResponse;
import com.org.dto.OrganisationRequest;
import com.org.dto.OrganisationResponse;
import com.org.service.OrganisationService;
import jakarta.validation.Valid;

import org.springframework.data.repository.query.Param;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/organisations")
public class OrganisationController {

    private final DepartmentWebClient departmentwebclient;
    private final OrganisationService organisationService;

    public OrganisationController(OrganisationService organisationService, DepartmentWebClient departmentwebclient) {
        this.organisationService = organisationService;
        this.departmentwebclient = departmentwebclient;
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
        organisationService.findById(id);
        return departmentwebclient.findByOrganisationId(id);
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
