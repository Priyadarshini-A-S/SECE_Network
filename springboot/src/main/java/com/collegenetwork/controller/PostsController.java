package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.*;
import com.collegenetwork.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
public class PostsController {

    private final PostRepository postRepository;
    private final LikeRepository likeRepository;

    public PostsController(PostRepository postRepository, LikeRepository likeRepository) {
        this.postRepository = postRepository;
        this.likeRepository = likeRepository;
    }

    @GetMapping
    public List<PostDto> getAllPosts(@RequestParam(required = false) String type) {
        List<Post> posts = type != null
                ? postRepository.findByTypeOrderByCreatedAtDesc(Post.PostType.valueOf(type))
                : postRepository.findAllByOrderByCreatedAtDesc();
        return posts.stream().map(this::toDto).toList();
    }

    @PostMapping
    public ResponseEntity<PostDto> createPost(@RequestBody CreatePostRequest req,
                                              @AuthenticationPrincipal User user) {
        Post post = Post.builder()
                .user(user)
                .content(req.content)
                .domain(req.domain)
                .lookingForTeammates(req.lookingForTeammates)
                .type(req.lookingForTeammates ? Post.PostType.LOOKING_FOR_TEAMMATE : Post.PostType.NORMAL)
                .build();
        postRepository.save(post);
        return ResponseEntity.status(201).body(toDto(post));
    }

    @PostMapping("/{id}/like")
    public ResponseEntity<PostDto> likePost(@PathVariable UUID id, @AuthenticationPrincipal User user) {
        Post post = postRepository.findById(id).orElseThrow();
        likeRepository.findByPostIdAndUserId(id, user.getId()).ifPresentOrElse(
                like -> likeRepository.delete(like),
                () -> likeRepository.save(Like.builder().post(post).user(user).build())
        );
        return ResponseEntity.ok(toDto(postRepository.findById(id).orElseThrow()));
    }

    @PostMapping("/{id}/comment")
    public ResponseEntity<PostDto> commentPost(@PathVariable UUID id,
                                               @RequestBody CommentRequest req,
                                               @AuthenticationPrincipal User user) {
        Post post = postRepository.findById(id).orElseThrow();
        Comment comment = Comment.builder().post(post).user(user).content(req.content).build();
        post.getComments().add(comment);
        postRepository.save(post);
        return ResponseEntity.status(201).body(toDto(postRepository.findById(id).orElseThrow()));
    }

    PostDto toDto(Post post) {
        PostDto dto = new PostDto();
        dto.id = post.getId();
        dto.userId = post.getUser().getId();
        dto.content = post.getContent();
        dto.domain = post.getDomain();
        dto.type = post.getType().name();
        dto.lookingForTeammates = post.isLookingForTeammates();
        dto.timestamp = post.getCreatedAt();
        dto.author = AuthController.toDto(post.getUser());
        dto.likes = post.getLikes() != null ? post.getLikes().size() : 0;
        dto.likedBy = post.getLikes() != null ? post.getLikes().stream().map(l -> l.getUser().getId()).toList() : List.of();
        dto.comments = post.getComments() != null ? post.getComments().stream().map(c -> {
            CommentDto cd = new CommentDto();
            cd.id = c.getId(); cd.userId = c.getUser().getId();
            cd.content = c.getContent(); cd.timestamp = c.getCreatedAt();
            cd.user = AuthController.toDto(c.getUser());
            return cd;
        }).toList() : List.of();
        return dto;
    }
}
