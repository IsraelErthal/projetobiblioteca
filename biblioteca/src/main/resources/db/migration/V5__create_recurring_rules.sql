create table recurring_rules (
    id bigint primary key auto_increment,
    ativo boolean not null default true,
    created_at timestamp,
    updated_at timestamp,
    deleted_at timestamp,
    user_id bigint not null,
    space_id bigint not null,
    space_type varchar(20) not null,
    start_time time not null,
    duration numeric(21,0) not null,
    people_count integer not null,
    start_date date not null,
    end_date date not null,
    status varchar(20) not null
);

create table recurring_rule_days (
    recurring_rule_id bigint not null,
    day_of_week varchar(20) not null
);

alter table recurring_rules add constraint fk_recurring_rules_user foreign key (user_id) references users(id);
alter table recurring_rule_days add constraint fk_recurring_rule_days_rule foreign key (recurring_rule_id) references recurring_rules(id);
