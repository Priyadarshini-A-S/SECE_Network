package com.collegenetwork.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity @Table(name = "groups")
public class Group {
    @Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;
    @Column(nullable = false) private String name;
    @Column(columnDefinition = "TEXT") private String description;
    @Enumerated(EnumType.STRING) private GroupType groupType = GroupType.PROJECT;
    @ManyToOne(fetch = FetchType.EAGER) @JoinColumn(name = "created_by", nullable = false) private User creator;
    @Column(unique = true) private UUID postId;
    @OneToMany(mappedBy = "group", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<GroupMember> members = new ArrayList<>();
    @OneToMany(mappedBy = "group", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("createdAt ASC") private List<GroupMessage> messages = new ArrayList<>();
    @CreationTimestamp private LocalDateTime createdAt;

    public enum GroupType { HACKATHON, PAPER_PRESENTATION, PROJECT }
    public Group() {}
    public UUID getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public GroupType getGroupType() { return groupType; }
    public void setGroupType(GroupType groupType) { this.groupType = groupType; }
    public User getCreator() { return creator; }
    public void setCreator(User creator) { this.creator = creator; }
    public UUID getPostId() { return postId; }
    public void setPostId(UUID postId) { this.postId = postId; }
    public List<GroupMember> getMembers() { return members; }
    public void setMembers(List<GroupMember> members) { this.members = members; }
    public List<GroupMessage> getMessages() { return messages; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final Group g = new Group();
        public Builder name(String v) { g.name = v; return this; }
        public Builder description(String v) { g.description = v; return this; }
        public Builder groupType(GroupType v) { g.groupType = v; return this; }
        public Builder creator(User v) { g.creator = v; return this; }
        public Builder postId(UUID v) { g.postId = v; return this; }
        public Builder members(List<GroupMember> v) { g.members = v; return this; }
        public Builder messages(List<GroupMessage> v) { g.messages = v; return this; }
        public Group build() { return g; }
    }
}
