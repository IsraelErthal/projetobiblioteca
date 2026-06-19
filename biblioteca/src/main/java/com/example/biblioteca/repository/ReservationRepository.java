package com.example.biblioteca.repository;

import com.example.biblioteca.entity.Reservation;
import com.example.biblioteca.entity.User;
import com.example.biblioteca.enums.ReservationStatus;
import com.example.biblioteca.enums.SpaceType;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ReservationRepository extends BaseRepository<Reservation, Long> {
    List<Reservation> findByUserOrderByStartTimeDesc(User user);
    Page<Reservation> findByStatus(ReservationStatus status, Pageable pageable);
    Page<Reservation> findBySpaceType(SpaceType spaceType, Pageable pageable);
    List<Reservation> findByStatus(ReservationStatus status);
    long countByStatus(ReservationStatus status);

    @Query("""
        select count(r) from Reservation r
        where r.status in :statuses
        and (:spaceType is null or r.spaceType = :spaceType)
        and r.startTime >= :startTime and r.startTime < :endTime
        """)
    long countInPeriod(@Param("startTime") LocalDateTime startTime,
                       @Param("endTime") LocalDateTime endTime,
                       @Param("spaceType") SpaceType spaceType,
                       @Param("statuses") Collection<ReservationStatus> statuses);

    @Query("""
        select r from Reservation r
        where r.spaceId = :spaceId and r.spaceType = :spaceType
        and r.status in :statuses
        and r.startTime < :endTime and r.endTime > :startTime
        """)
    List<Reservation> findOverlaps(@Param("spaceId") Long spaceId,
                                   @Param("spaceType") SpaceType spaceType,
                                   @Param("startTime") LocalDateTime startTime,
                                   @Param("endTime") LocalDateTime endTime,
                                   @Param("statuses") Collection<ReservationStatus> statuses);

    @Query("""
        select r from Reservation r
        where r.user = :user and r.status in :statuses
        and r.startTime < :endTime and r.endTime > :startTime
        """)
    List<Reservation> findUserOverlaps(@Param("user") User user,
                                       @Param("startTime") LocalDateTime startTime,
                                       @Param("endTime") LocalDateTime endTime,
                                       @Param("statuses") Collection<ReservationStatus> statuses);

    List<Reservation> findByStartTimeLessThanEqualAndStatus(LocalDateTime now, ReservationStatus status);
    List<Reservation> findByCheckinDeadlineLessThanAndStatus(LocalDateTime now, ReservationStatus status);
}
