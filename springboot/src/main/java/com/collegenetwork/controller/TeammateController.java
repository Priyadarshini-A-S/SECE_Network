package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.*;
import com.collegenetwork.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/teammate")
public class TeammateController {

    private final TeammateRequestRepository requestRepository;
    private final PostRepository postRepository;
    private final GroupRepository groupRepository;
    private final GroupsController groupsController;

    public TeammateController(TeammateRequestRepository requestRepository,
                               PostRepository postRepository,
                               GroupRepository groupRepository,
                               GroupsController groupsController) {
        this.requestRepository = requestRepository;
        this.postRepository = postRepository;
        this.groupRepository = groupRepository;
        this.groupsController = groupsController;
    }

    @PostMapping("/request")
    public ResponseEntity<?> sendInterest(@RequestBody TeammateInterestRequest req,
                                          @AuthenticationPrincipal User currentUser) {
        Post post = postRepository.findById(req.postId).orElse(null);
        if (post == null) return ResponseEntity.status(404).body(Map.of("error", "Post not found"));
        if (post.getUser().getId().equals(currentUser.getId()))
            return ResponseEntity.badRequest().body(Map.of("error", "Cannot request your own post"));
        if (post.getType() != Post.PostType.LOOKING_FOR_TEAMMATE)
            return ResponseEntity.badRequest().body(Map.of("error", "Post is not looking for teammates"));
        if (requestRepository.existsByPostIdAndRequesterId(req.postId, currentUser.getId()))
            return ResponseEntity.badRequest().body(Map.of("error", "Already sent interest"));

        TeammateRequest tr = TeammateRequest.builder().post(post).requester(currentUser).build();
        requestRepository.save(tr);
        return ResponseEntity.status(201).body(toDto(tr));
    }

    @GetMapping("/requests/{postId}")
    public ResponseEntity<?> getRequestsForPost(@PathVariable UUID postId,
                                                @AuthenticationPrincipal User currentUser) {
        Post post = postRepository.findById(postId).orElse(null);
        if (post == null) return ResponseEntity.status(404).body(Map.of("error", "Post not found"));
        if (!post.getUser().getId().equals(currentUser.getId()))
            return ResponseEntity.status(403).body(Map.of("error", "Only post creator can view requests"));

        return ResponseEntity.ok(requestRepository.findByPostIdOrderByCreatedAtDesc(postId)
                .stream().map(this::toDto).toList());
    }

    @GetMapping("/my-requests")
    public List<TeammateRequestDto> getMyRequests(@AuthenticationPrincipal User currentUser) {
        return requestRepository.findByRequesterIdOrderByCreatedAtDesc(currentUser.getId())
                .stream().map(this::toDto).toList();
    }

    @PatchMapping("/request/{requestId}/accept")
    public ResponseEntity<?> acceptRequest(@PathVariable UUID requestId,
                                           @AuthenticationPrincipal User currentUser) {
        TeammateRequest tr = requestRepository.findById(requestId).orElse(null);
        if (tr == null) return ResponseEntity.status(404).body(Map.of("error", "Request not found"));
        if (!tr.getPost().getUser().getId().equals(currentUser.getId()))
            return ResponseEntity.status(403).body(Map.of("error", "Only post creator can accept"));
        if (tr.getStatus() != TeammateRequest.Status.PENDING)
            return ResponseEntity.badRequest().body(Map.of("error", "Request already processed"));

        tr.setStatus(TeammateRequest.Status.ACCEPTED);
        requestRepository.save(tr);

        // Find or create group
        Group group = groupRepository.findByPostId(tr.getPost().getId()).orElse(null);

        if (group == null) {
            Group.GroupType groupType = resolveGroupType(tr.getPost().getDomain());
            group = Group.builder()
                    .name(currentUser.getName() + "'s Team — " + tr.getPost().getDomain())
                    .description(tr.getPost().getContent().substring(0, Math.min(120, tr.getPost().getContent().length())))
                    .groupType(groupType)
                    .creator(currentUser)
                    .postId(tr.getPost().getId())
                    .members(new ArrayList<>())
                    .messages(new ArrayList<>())
                    .build();

            GroupMember adminMember = GroupMember.builder().group(group).user(currentUser).role(GroupMember.Role.ADMIN).build();
            GroupMember newMember = GroupMember.builder().group(group).user(tr.getRequester()).role(GroupMember.Role.MEMBER).build();
            group.getMembers().add(adminMember);
            group.getMembers().add(newMember);
            groupRepository.save(group);
        } else {
            boolean alreadyMember = group.getMembers().stream()
                    .anyMatch(m -> m.getUser().getId().equals(tr.getRequester().getId()));
            if (!alreadyMember) {
                GroupMember newMember = GroupMember.builder().group(group).user(tr.getRequester()).role(GroupMember.Role.MEMBER).build();
                group.getMembers().add(newMember);
                groupRepository.save(group);
            }
        }

        Group saved = groupRepository.findById(group.getId()).orElseThrow();
        return ResponseEntity.ok(Map.of("message", "Request accepted", "group", groupsController.toDto(saved)));
    }

    @PatchMapping("/request/{requestId}/reject")
    public ResponseEntity<?> rejectRequest(@PathVariable UUID requestId,
                                           @AuthenticationPrincipal User currentUser) {
        TeammateRequest tr = requestRepository.findById(requestId).orElse(null);
        if (tr == null) return ResponseEntity.status(404).body(Map.of("error", "Request not found"));
        if (!tr.getPost().getUser().getId().equals(currentUser.getId()))
            return ResponseEntity.status(403).body(Map.of("error", "Only post creator can reject"));
        if (tr.getStatus() != TeammateRequest.Status.PENDING)
            return ResponseEntity.badRequest().body(Map.of("error", "Request already processed"));

        tr.setStatus(TeammateRequest.Status.REJECTED);
        requestRepository.save(tr);
        return ResponseEntity.ok(Map.of("message", "Request rejected"));
    }

    private Group.GroupType resolveGroupType(String domain) {
        return switch (domain) {
            case "GenAI", "Fullstack", "Cloud", "DevOps", "Blockchain" -> Group.GroupType.HACKATHON;
            case "Data Science", "VLSI", "Cybersecurity" -> Group.GroupType.PAPER_PRESENTATION;
            default -> Group.GroupType.PROJECT;
        };
    }

    TeammateRequestDto toDto(TeammateRequest tr) {
        TeammateRequestDto dto = new TeammateRequestDto();
        dto.id = tr.getId(); dto.postId = tr.getPost().getId();
        dto.status = tr.getStatus().name(); dto.createdAt = tr.getCreatedAt();
        dto.requester = AuthController.toDto(tr.getRequester());
        return dto;
    }
}
