package com.collegenetwork.controller;

import com.collegenetwork.dto.Dtos.*;
import com.collegenetwork.model.Message;
import com.collegenetwork.model.User;
import com.collegenetwork.repository.MessageRepository;
import com.collegenetwork.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/messages")
public class MessagesController {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    public MessagesController(MessageRepository messageRepository, UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/{userId}/{otherUserId}")
    public List<MessageDto> getConversation(@PathVariable UUID userId, @PathVariable UUID otherUserId) {
        return messageRepository.findConversation(userId, otherUserId).stream().map(this::toDto).toList();
    }

    @PostMapping
    public ResponseEntity<MessageDto> sendMessage(@RequestBody MessageRequest req,
                                                  @AuthenticationPrincipal User sender) {
        User receiver = userRepository.findById(req.toUserId).orElseThrow();
        Message message = Message.builder().sender(sender).receiver(receiver).text(req.text).build();
        messageRepository.save(message);
        return ResponseEntity.status(201).body(toDto(message));
    }

    private MessageDto toDto(Message m) {
        MessageDto dto = new MessageDto();
        dto.id = m.getId(); dto.senderId = m.getSender().getId();
        dto.receiverId = m.getReceiver().getId(); dto.text = m.getText(); dto.timestamp = m.getCreatedAt();
        return dto;
    }
}
