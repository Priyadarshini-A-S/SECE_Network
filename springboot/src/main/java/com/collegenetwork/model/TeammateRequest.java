package com.collegenetwork.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "teammate_requests", uniqueConstraints = @UniqueConstraint(columnNames = {"post_id", "requester_id"}))
public class TeammateRequest {
    @Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "post_id", nullable = false) private Post post;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "requester_id", nullable = false) private User requester;
    @Enumerated(EnumType.STRING) private Status status = Status.PENDING;
    @CreationTimestamp private LocalDateTime createdAt;

    public enum Status { PENDING, ACCEPTED, REJECTED }
    public TeammateRequest() {}
    public UUID getId() { return id; }
    public Post getPost() { return post; }
    public void setPost(Post post) { this.post = post; }
    public User getRequester() { return requester; }
    public void setRequester(User requester) { this.requester = requester; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final TeammateRequest t = new TeammateRequest();
        public Builder post(Post v) { t.post = v; return this; }
        public Builder requester(User v) { t.requester = v; return this; }
        public TeammateRequest build() { return t; }
    }
}
