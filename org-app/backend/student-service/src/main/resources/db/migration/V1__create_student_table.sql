CREATE TABLE student (
    id               BIGSERIAL PRIMARY KEY,
    first_name       VARCHAR(100) NOT NULL,
    last_name        VARCHAR(100) NOT NULL,
    email            VARCHAR(150) NOT NULL UNIQUE,
    organisation_id  BIGINT NOT NULL,
    department_id    BIGINT NOT NULL,
    enrollment_date  DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE INDEX idx_student_organisation_id ON student(organisation_id);
CREATE INDEX idx_student_department_id ON student(department_id);

-- organisation_id / department_id below correspond to seed rows created by
-- org-department-service's own migration (organisation 1/2, department 1-3).
-- There is no FK constraint here on purpose -- these are separate databases
-- owned by separate services (database-per-service).
INSERT INTO student (first_name, last_name, email, organisation_id, department_id, enrollment_date) VALUES
    ('Ada',    'Lovelace', 'ada.lovelace@acme.edu',   1, 1, '2023-09-01'),
    ('Alan',   'Turing',   'alan.turing@acme.edu',    1, 1, '2023-09-01'),
    ('Grace',  'Hopper',   'grace.hopper@acme.edu',   1, 2, '2022-09-01'),
    ('Linus',  'Torvalds', 'linus.torvalds@globex.edu', 2, 3, '2024-01-15');
