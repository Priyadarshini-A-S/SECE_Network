package com.collegenetwork.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "group_members", uniqueConstraints = @UniqueConstraint(columnNames = {"group_id", "user_id"}))
public class GroupMember {
    @Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "group_id", nullable = false) private Group group;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "user_id", nullable = false) private User user;
    @Enumerated(EnumType.STRING) private Role role = Role.MEMBER;
    @CreationTimestamp private LocalDateTime joinedAt;

    public enum Role { ADMIN, MEMBER }
    public GroupMember() {}
    public UUID getId() { return id; }
    public Group getGroup() { return group; }
    public void setGroup(Group group) { this.group = group; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public LocalDateTime getJoinedAt() { return joinedAt; }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final GroupMember m = new GroupMember();
        public Builder group(Group v) { m.group = v; return this; }
        public Builder user(User v) { m.user = v; return this; }
        public Builder role(Role v) { m.role = v; return this; }
        public GroupMember build() { return m; }
    }
}
