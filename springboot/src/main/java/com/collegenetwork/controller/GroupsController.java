package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.*;
import com.collegenetwork.repository.GroupMessageRepository;
import com.collegenetwork.repository.GroupRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/groups")
public class GroupsController {

    private final GroupRepository groupRepository;
    private final GroupMessageRepository groupMessageRepository;

    public GroupsController(GroupRepository groupRepository, GroupMessageRepository groupMessageRepository) {
        this.groupRepository = groupRepository;
        this.groupMessageRepository = groupMessageRepository;
    }

    @GetMapping("/my")
    public List<GroupDto> getMyGroups(@AuthenticationPrincipal User currentUser) {
        return groupRepository.findGroupsByMemberId(currentUser.getId())
                .stream().map(this::toDto).toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getGroupById(@PathVariable UUID id, @AuthenticationPrincipal User currentUser) {
        Group group = groupRepository.findById(id).orElse(null);
        if (group == null) return ResponseEntity.status(404).body(Map.of("error", "Group not found"));
        boolean isMember = group.getMembers().stream().anyMatch(m -> m.getUser().getId().equals(currentUser.getId()));
        if (!isMember) return ResponseEntity.status(403).body(Map.of("error", "Not a member"));
        return ResponseEntity.ok(toDto(group));
    }

    @GetMapping("/{id}/messages")
    public ResponseEntity<?> getGroupMessages(@PathVariable UUID id, @AuthenticationPrincipal User currentUser) {
        Group group = groupRepository.findById(id).orElse(null);
        if (group == null) return ResponseEntity.status(404).body(Map.of("error", "Group not found"));
        boolean isMember = group.getMembers().stream().anyMatch(m -> m.getUser().getId().equals(currentUser.getId()));
        if (!isMember) return ResponseEntity.status(403).body(Map.of("error", "Not a member"));

        return ResponseEntity.ok(groupMessageRepository.findByGroupIdOrderByCreatedAtAsc(id)
                .stream().map(this::toMsgDto).toList());
    }

    @PostMapping("/{id}/messages")
    public ResponseEntity<?> sendGroupMessage(@PathVariable UUID id,
                                              @RequestBody GroupMessageRequest req,
                                              @AuthenticationPrincipal User currentUser) {
        Group group = groupRepository.findById(id).orElse(null);
        if (group == null) return ResponseEntity.status(404).body(Map.of("error", "Group not found"));
        boolean isMember = group.getMembers().stream().anyMatch(m -> m.getUser().getId().equals(currentUser.getId()));
        if (!isMember) return ResponseEntity.status(403).body(Map.of("error", "Not a member"));

        GroupMessage msg = GroupMessage.builder().group(group).user(currentUser).text(req.text).build();
        groupMessageRepository.save(msg);
        return ResponseEntity.status(201).body(toMsgDto(msg));
    }

    GroupDto toDto(Group g) {
        GroupDto dto = new GroupDto();
        dto.id = g.getId(); dto.name = g.getName(); dto.description = g.getDescription();
        dto.groupType = g.getGroupType().name(); dto.createdAt = g.getCreatedAt();
        dto.creator = AuthController.toDto(g.getCreator());
        dto.members = g.getMembers() != null ? g.getMembers().stream().map(m -> {
            GroupMemberDto md = new GroupMemberDto();
            md.id = m.getId(); md.user = AuthController.toDto(m.getUser());
            md.role = m.getRole().name(); md.joinedAt = m.getJoinedAt();
            return md;
        }).toList() : List.of();
        return dto;
    }

    private GroupMessageDto toMsgDto(GroupMessage m) {
        GroupMessageDto dto = new GroupMessageDto();
        dto.id = m.getId(); dto.groupId = m.getGroup().getId();
        dto.senderId = m.getUser().getId(); dto.senderName = m.getUser().getName();
        dto.senderAvatar = m.getUser().getAvatar(); dto.text = m.getText(); dto.timestamp = m.getCreatedAt();
        return dto;
    }
}
