package com.collegenetwork.repository;

import com.collegenetwork.model.Connection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ConnectionRepository extends JpaRepository<Connection, UUID> {

    @Query("SELECT c FROM Connection c WHERE c.status = 'ACCEPTED' AND (c.sender.id = :userId OR c.receiver.id = :userId)")
    List<Connection> findAcceptedConnectionsByUserId(@Param("userId") UUID userId);

    @Query("SELECT c FROM Connection c WHERE (c.sender.id = :u1 AND c.receiver.id = :u2) OR (c.sender.id = :u2 AND c.receiver.id = :u1)")
    Optional<Connection> findBetweenUsers(@Param("u1") UUID u1, @Param("u2") UUID u2);
}
