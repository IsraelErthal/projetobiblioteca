package com.example.biblioteca.repository;

import com.example.biblioteca.entity.RecurringRule;
import com.example.biblioteca.enums.RecurringStatus;
import java.util.List;

public interface RecurringRuleRepository extends BaseRepository<RecurringRule, Long> {
    List<RecurringRule> findByStatus(RecurringStatus status);
}
