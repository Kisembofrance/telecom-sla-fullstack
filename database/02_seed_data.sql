-- 02_seed_data.sql: Initial Telecom Test Records

INSERT INTO engineers (full_name, email, role, password_hash) VALUES
('Francis Kisembo', 'francis@telecom-ops.local', 'ADMIN', '$2b$10$placeholderhash001'),
('NOC Shift Lead', 'noc@telecom-ops.local', 'NOC_TECH', '$2b$10$placeholderhash002');

INSERT INTO network_sites (site_id, site_name, region, link_type, capacity_mbps) VALUES
('KLA-001', 'Kololo Core Hub', 'Central', 'Fiber', 10000),
('MBR-014', 'Mbarara Hill Relay', 'Western', 'Microwave', 500),
('KSE-008', 'Kasese Town Aggregator', 'Western', 'Microwave', 500);

INSERT INTO incident_tickets (site_id, assigned_to, severity, status, summary) VALUES
('MBR-014', 1, 'CRITICAL', 'OPEN', 'Microwave RSL degraded below -65 dBm; intermittent packet loss'),
('KLA-001', 2, 'MINOR', 'RESOLVED', 'BGP peer flap on secondary optical port; auto-recovered');
