package com.collegenetwork.repository;

import com.collegenetwork.model.TeammateRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TeammateRequestRepository extends JpaRepository<TeammateRequest, UUID> {
    List<TeammateRequest> findByPostIdOrderByCreatedAtDesc(UUID postId);
    List<TeammateRequest> findByRequesterIdOrderByCreatedAtDesc(UUID requesterId);
    Optional<TeammateRequest> findByPostIdAndRequesterId(UUID postId, UUID requesterId);
    boolean existsByPostIdAndRequesterId(UUID postId, UUID requesterId);
}
