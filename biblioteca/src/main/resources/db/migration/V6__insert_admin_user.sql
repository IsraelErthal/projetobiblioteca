insert ignore into users (ativo, created_at, updated_at, name, email, cpf, phone, password_hash, institution, type, role)
values (true, current_timestamp, current_timestamp, 'Administrador', 'admin@biblioteca.com', '00000000000', null, 'Admin@2025', 'SENAI', 'COLABORADOR', 'ADMIN');
