package com.collegenetwork.repository;

import com.collegenetwork.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID> {
    List<Post> findAllByOrderByCreatedAtDesc();
    List<Post> findByTypeOrderByCreatedAtDesc(Post.PostType type);
    List<Post> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
