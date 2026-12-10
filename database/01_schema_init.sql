-- 01_schema_init.sql: Normalized 3NF Telecom Incident & SLA Schema

CREATE TABLE engineers (
    engineer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('NOC_TECH', 'TRANSMISSION_ENG', 'ADMIN')),
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE network_sites (
    site_id VARCHAR(20) PRIMARY KEY,
    site_name VARCHAR(100) NOT NULL,
    region VARCHAR(40) NOT NULL CHECK (region IN ('Central', 'Western', 'Eastern', 'Northern')),
    link_type VARCHAR(20) NOT NULL CHECK (link_type IN ('Fiber', 'Microwave', 'Hybrid')),
    capacity_mbps INT NOT NULL CHECK (capacity_mbps > 0)
);

CREATE TABLE incident_tickets (
    ticket_id SERIAL PRIMARY KEY,
    site_id VARCHAR(20) NOT NULL REFERENCES network_sites(site_id) ON DELETE RESTRICT,
    assigned_to INT REFERENCES engineers(engineer_id) ON DELETE SET NULL,
    severity VARCHAR(15) NOT NULL CHECK (severity IN ('CRITICAL', 'MAJOR', 'MINOR')),
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED')),
    summary VARCHAR(255) NOT NULL,
    opened_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL
);

CREATE INDEX idx_tickets_status_severity ON incident_tickets(status, severity);
CREATE INDEX idx_tickets_site_id ON incident_tickets(site_id);
