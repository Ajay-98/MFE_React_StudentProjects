CREATE TABLE organisation (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    code        VARCHAR(30)  NOT NULL UNIQUE,
    address     VARCHAR(255),
    created_at  TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE department (
    id               BIGSERIAL PRIMARY KEY,
    name             VARCHAR(150) NOT NULL,
    code             VARCHAR(30)  NOT NULL,
    organisation_id  BIGINT NOT NULL REFERENCES organisation(id) ON DELETE CASCADE,
    created_at       TIMESTAMP NOT NULL DEFAULT now(),
    CONSTRAINT uq_department_code_per_org UNIQUE (organisation_id, code)
);

CREATE INDEX idx_department_organisation_id ON department(organisation_id);

INSERT INTO organisation (name, code, address) VALUES
    ('Acme University', 'ACME', '1 Innovation Way, Springfield'),
    ('Globex Institute of Technology', 'GLOBEX', '42 Enterprise Blvd, Metropolis');

INSERT INTO department (name, code, organisation_id) VALUES
    ('Computer Science', 'CS', 1),
    ('Mechanical Engineering', 'MECH', 1),
    ('Business Administration', 'BUS', 2);
