package com.orgapp.orgdept.controller;

import com.orgapp.orgdept.client.StudentClient;
import com.orgapp.orgdept.dto.DepartmentRequest;
import com.orgapp.orgdept.dto.DepartmentResponse;
import com.orgapp.orgdept.dto.StudentResponse;
import com.orgapp.orgdept.service.DepartmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    private final DepartmentService departmentService;
    private final StudentClient studentClient;

    public DepartmentController(DepartmentService departmentService, StudentClient studentClient) {
        this.departmentService = departmentService;
        this.studentClient = studentClient;
    }

    @GetMapping
    public List<DepartmentResponse> findAll() {
        return departmentService.findAll();
    }

    @GetMapping("/{id}")
    public DepartmentResponse findById(@PathVariable Long id) {
        return departmentService.findById(id);
    }

    @GetMapping("/{id}/students")
    public List<StudentResponse> studentsForDepartment(@PathVariable Long id) {
        departmentService.findById(id);
        return studentClient.findByDepartmentId(id);
    }

    @PostMapping
    public ResponseEntity<DepartmentResponse> create(@Valid @RequestBody DepartmentRequest request) {
        DepartmentResponse created = departmentService.create(request);
        return ResponseEntity.created(URI.create("/api/departments/" + created.id())).body(created);
    }

    @PutMapping("/{id}")
    public DepartmentResponse update(@PathVariable Long id, @Valid @RequestBody DepartmentRequest request) {
        return departmentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        departmentService.delete(id);
    }
}
