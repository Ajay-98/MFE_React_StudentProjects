CREATE TABLE organisation (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    code        VARCHAR(30)  NOT NULL UNIQUE,
    address     VARCHAR(255),
    created_at  TIMESTAMP NOT NULL DEFAULT now()
);

INSERT INTO organisation (name, code, address) VALUES
    ('Acme University', 'ACME', '1 Innovation Way, Springfield'),
    ('Globex Institute of Technology', 'GLOBEX', '42 Enterprise Blvd, Metropolis');
