create table users (
    id bigint primary key auto_increment,
    ativo boolean not null default true,
    created_at timestamp,
    updated_at timestamp,
    deleted_at timestamp,
    name varchar(160) not null,
    email varchar(180) not null unique,
    cpf varchar(11) not null unique,
    phone varchar(20),
    password_hash varchar(255) not null,
    institution varchar(20) not null,
    type varchar(20) not null,
    role varchar(20) not null
);
