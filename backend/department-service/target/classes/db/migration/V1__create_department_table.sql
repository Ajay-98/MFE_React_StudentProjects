CREATE TABLE department (
    id               BIGSERIAL PRIMARY KEY,
    name             VARCHAR(150) NOT NULL,
    code             VARCHAR(30)  NOT NULL,
    organisation_id  BIGINT NOT NULL,
    created_at       TIMESTAMP NOT NULL DEFAULT now(),
    CONSTRAINT uq_department_code_per_org UNIQUE (organisation_id, code)
);

CREATE INDEX idx_department_organisation_id ON department(organisation_id);

-- organisation_id below corresponds to seed rows created by
-- organisation-service's own migration (organisation 1/2). There is no FK
-- constraint here on purpose -- these are separate databases owned by
-- separate services (database-per-service).
INSERT INTO department (name, code, organisation_id) VALUES
    ('Computer Science', 'CS', 1),
    ('Mechanical Engineering', 'MECH', 1),
    ('Business Administration', 'BUS', 2);
