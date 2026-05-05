package com.collegenetwork.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "posts")
public class Post {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, columnDefinition = "TEXT") private String content;
    @Column(nullable = false) private String domain;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private PostType type = PostType.NORMAL;

    @Column(nullable = false) private boolean lookingForTeammates = false;

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<Like> likes = new ArrayList<>();

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("createdAt ASC")
    private List<Comment> comments = new ArrayList<>();

    @CreationTimestamp private LocalDateTime createdAt;

    public enum PostType { NORMAL, LOOKING_FOR_TEAMMATE }

    public Post() {}

    public UUID getId() { return id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    public PostType getType() { return type; }
    public void setType(PostType type) { this.type = type; }
    public boolean isLookingForTeammates() { return lookingForTeammates; }
    public void setLookingForTeammates(boolean v) { this.lookingForTeammates = v; }
    public List<Like> getLikes() { return likes; }
    public List<Comment> getComments() { return comments; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final Post p = new Post();
        public Builder user(User v) { p.user = v; return this; }
        public Builder content(String v) { p.content = v; return this; }
        public Builder domain(String v) { p.domain = v; return this; }
        public Builder type(PostType v) { p.type = v; return this; }
        public Builder lookingForTeammates(boolean v) { p.lookingForTeammates = v; return this; }
        public Post build() { return p; }
    }
}
