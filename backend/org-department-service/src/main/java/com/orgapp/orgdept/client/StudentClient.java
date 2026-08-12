package com.orgapp.orgdept.client;

import com.orgapp.orgdept.dto.StudentResponse;
import com.orgapp.orgdept.exception.StudentServiceUnavailableException;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientException;

import java.time.Duration;
import java.util.List;

/**
 * Reads student data from student-service. org-department-service owns no
 * student rows of its own -- this WebClient call is the only source.
 */
@Component
public class StudentClient {

    private static final Duration TIMEOUT = Duration.ofSeconds(5);

    private final WebClient studentServiceWebClient;

    public StudentClient(WebClient studentServiceWebClient) {
        this.studentServiceWebClient = studentServiceWebClient;
    }

    public List<StudentResponse> findByOrganisationId(Long organisationId) {
        return fetch(uriBuilder -> uriBuilder
                .path("/api/students")
                .queryParam("organisationId", organisationId)
                .build());
    }

    public List<StudentResponse> findByDepartmentId(Long departmentId) {
        return fetch(uriBuilder -> uriBuilder
                .path("/api/students")
                .queryParam("departmentId", departmentId)
                .build());
    }

    private List<StudentResponse> fetch(java.util.function.Function<org.springframework.web.util.UriBuilder, java.net.URI> uriFunction) {
        try {
            return studentServiceWebClient.get()
                    .uri(uriFunction)
                    .retrieve()
                    .bodyToFlux(StudentResponse.class)
                    .collectList()
                    .block(TIMEOUT);
        } catch (WebClientException e) {
            throw new StudentServiceUnavailableException("Unable to reach student-service", e);
        }
    }
}
