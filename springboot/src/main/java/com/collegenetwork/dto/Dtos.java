package com.collegenetwork.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public class Dtos {

    public static class LoginRequest {
        public String email;
        public String password;
    }

    public static class RegisterRequest {
        public String username, name, email, password, bio;
        public List<String> domains, skills;
    }

    public static class AuthResponse {
        public UserDto user;
        public String token;
    }

    public static class UserDto {
        public UUID id;
        public String username, name, email, bio, avatar;
        public List<String> domains, skills;
        public LocalDateTime createdAt;
    }

    public static class UpdateUserRequest {
        public String name, bio;
        public List<String> domains, skills;
    }

    public static class CreatePostRequest {
        public String content, domain;
        public boolean lookingForTeammates;
    }

    public static class PostDto {
        public UUID id, userId;
        public String content, domain, type;
        public boolean lookingForTeammates;
        public int likes;
        public List<UUID> likedBy;
        public List<CommentDto> comments;
        public UserDto author;
        public LocalDateTime timestamp;
    }

    public static class CommentDto {
        public UUID id, userId;
        public String content;
        public LocalDateTime timestamp;
        public UserDto user;
    }

    public static class CommentRequest {
        public String content;
    }

    public static class ConnectionRequest {
        public UUID toUserId;
    }

    public static class MessageRequest {
        public UUID toUserId;
        public String text;
    }

    public static class MessageDto {
        public UUID id, senderId, receiverId;
        public String text;
        public LocalDateTime timestamp;
    }

    public static class TeammateInterestRequest {
        public UUID postId;
    }

    public static class TeammateRequestDto {
        public UUID id, postId;
        public String status;
        public LocalDateTime createdAt;
        public UserDto requester;
    }

    public static class GroupDto {
        public UUID id;
        public String name, description, groupType;
        public UserDto creator;
        public List<GroupMemberDto> members;
        public LocalDateTime createdAt;
    }

    public static class GroupMemberDto {
        public UUID id;
        public UserDto user;
        public String role;
        public LocalDateTime joinedAt;
    }

    public static class GroupMessageDto {
        public UUID id, groupId, senderId;
        public String senderName, senderAvatar, text;
        public LocalDateTime timestamp;
    }

    public static class GroupMessageRequest {
        public String text;
    }
}
