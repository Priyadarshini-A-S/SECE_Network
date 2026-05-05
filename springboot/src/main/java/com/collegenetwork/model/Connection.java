package com.collegenetwork.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "connections", uniqueConstraints = @UniqueConstraint(columnNames = {"sender_id", "receiver_id"}))
public class Connection {
    @Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "sender_id", nullable = false) private User sender;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "receiver_id", nullable = false) private User receiver;
    @Enumerated(EnumType.STRING) private Status status = Status.ACCEPTED;
    @CreationTimestamp private LocalDateTime createdAt;

    public enum Status { PENDING, ACCEPTED }
    public Connection() {}
    public UUID getId() { return id; }
    public User getSender() { return sender; }
    public void setSender(User sender) { this.sender = sender; }
    public User getReceiver() { return receiver; }
    public void setReceiver(User receiver) { this.receiver = receiver; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final Connection c = new Connection();
        public Builder sender(User v) { c.sender = v; return this; }
        public Builder receiver(User v) { c.receiver = v; return this; }
        public Builder status(Status v) { c.status = v; return this; }
        public Connection build() { return c; }
    }
}
