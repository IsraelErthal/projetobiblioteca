create table computers (
    id bigint primary key auto_increment,
    ativo boolean not null default true,
    created_at timestamp,
    updated_at timestamp,
    deleted_at timestamp,
    identifier varchar(80) not null unique,
    location varchar(160) not null,
    status varchar(20) not null
);
