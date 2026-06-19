create table rooms (
    id bigint primary key auto_increment,
    ativo boolean not null default true,
    created_at timestamp,
    updated_at timestamp,
    deleted_at timestamp,
    name varchar(120) not null unique,
    capacity integer not null check (capacity between 1 and 5),
    description varchar(500),
    status varchar(20) not null
);
