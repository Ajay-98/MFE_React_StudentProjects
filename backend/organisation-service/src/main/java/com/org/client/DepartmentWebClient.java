package com.org.client;

import com.org.dto.DepartmentResponse;
import com.org.exception.DepartmentServiceUnavailableException;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientException;

import java.net.URI;
import java.time.Duration;
import java.util.List;
import java.util.function.Function;
import org.springframework.web.util.UriBuilder;

/**
 * Reads department data from department-service. organisation-service owns no
 * department rows of its own -- this WebClient call is the only source.
 */
@Component
public class DepartmentWebClient {

    private static final Duration TIMEOUT = Duration.ofSeconds(5);

    private final WebClient departmentServiceWebClient;

    public DepartmentWebClient(WebClient departmentServiceWebClient) {
        this.departmentServiceWebClient = departmentServiceWebClient;
    }

    public List<DepartmentResponse> findByOrganisationId(Long organisationId) {
        return fetch(uriBuilder -> uriBuilder
                .path("/api/departments")
                .queryParam("organisationId", organisationId)
                .build());
    }

    private List<DepartmentResponse> fetch(Function<UriBuilder, URI> uriFunction) {
        try {
            return departmentServiceWebClient.get()
                    .uri(uriFunction)
                    .retrieve()
                    .bodyToFlux(DepartmentResponse.class)
                    .collectList()
                    .block(TIMEOUT);
        } catch (WebClientException e) {
            throw new DepartmentServiceUnavailableException("Unable to reach department-service", e);
        }
    }
}
