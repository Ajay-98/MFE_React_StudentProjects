package com.orgapp.orgdept.service;

import com.orgapp.orgdept.dto.OrganisationRequest;
import com.orgapp.orgdept.dto.OrganisationResponse;
import com.orgapp.orgdept.entity.Organisation;
import com.orgapp.orgdept.exception.ResourceNotFoundException;
import com.orgapp.orgdept.repository.OrganisationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class OrganisationService {

    private final OrganisationRepository organisationRepository;

    public OrganisationService(OrganisationRepository organisationRepository) {
        this.organisationRepository = organisationRepository;
    }

    @Transactional(readOnly = true)
    public List<OrganisationResponse> findAll() {
        return organisationRepository.findAll().stream()
                .map(OrganisationResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public OrganisationResponse findById(Long id) {
        return OrganisationResponse.from(getOrganisationOrThrow(id));
    }

    public OrganisationResponse create(OrganisationRequest request) {
        Organisation organisation = new Organisation();
        organisation.setName(request.name());
        organisation.setCode(request.code());
        organisation.setAddress(request.address());
        return OrganisationResponse.from(organisationRepository.save(organisation));
    }

    public OrganisationResponse update(Long id, OrganisationRequest request) {
        Organisation organisation = getOrganisationOrThrow(id);
        organisation.setName(request.name());
        organisation.setCode(request.code());
        organisation.setAddress(request.address());
        return OrganisationResponse.from(organisationRepository.save(organisation));
    }

    public void delete(Long id) {
        Organisation organisation = getOrganisationOrThrow(id);
        organisationRepository.delete(organisation);
    }

    Organisation getOrganisationOrThrow(Long id) {
        return organisationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Organisation not found: " + id));
    }
}
