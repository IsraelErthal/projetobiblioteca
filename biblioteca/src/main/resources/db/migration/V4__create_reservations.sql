create table reservations (
    id bigint primary key auto_increment,
    ativo boolean not null default true,
    created_at timestamp,
    updated_at timestamp,
    deleted_at timestamp,
    user_id bigint not null,
    space_id bigint not null,
    space_type varchar(20) not null,
    start_time timestamp not null,
    end_time timestamp not null,
    people_count integer not null,
    status varchar(30) not null,
    checkin_deadline timestamp not null,
    checkin_time timestamp,
    recurring boolean not null default false,
    recurring_rule_id bigint,
    admin_note varchar(500)
);

alter table reservations add constraint fk_reservations_user foreign key (user_id) references users(id);
create index idx_reservations_space_time on reservations(space_id, space_type, start_time, end_time);
create index idx_reservations_user_time on reservations(user_id, start_time, end_time);
