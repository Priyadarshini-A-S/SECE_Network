package com.collegenetwork;

import com.collegenetwork.model.*;
import com.collegenetwork.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final ConnectionRepository connectionRepository;
    private final MessageRepository messageRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PostRepository postRepository,
                      ConnectionRepository connectionRepository, MessageRepository messageRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.connectionRepository = connectionRepository;
        this.messageRepository = messageRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return; // skip if already seeded

        String pwd = passwordEncoder.encode("password123");

        User u1 = userRepository.save(User.builder().username("priya_as").name("Priyadarshini A S")
                .email("priyadarshini.as2024cse@sece.ac.in").password(pwd)
                .bio("Passionate fullstack developer interested in cloud technologies")
                .avatar("https://ui-avatars.com/api/?name=Priyadarshini+A+S&background=0D8ABC&color=fff")
                .domains(List.of("Fullstack", "Cloud")).skills(List.of("React", "Node.js", "AWS", "Docker")).build());

        User u2 = userRepository.save(User.builder().username("nethra_s").name("Nethra S")
                .email("s.nethra2024cse@sece.ac.in").password(pwd)
                .bio("AI enthusiast exploring the frontiers of machine learning")
                .avatar("https://ui-avatars.com/api/?name=Nethra+S&background=7C3AED&color=fff")
                .domains(List.of("GenAI", "Data Science")).skills(List.of("Python", "TensorFlow", "PyTorch", "NLP")).build());

        User u3 = userRepository.save(User.builder().username("priya_p").name("Priya P")
                .email("priya.p2024cse@sece.ac.in").password(pwd)
                .bio("Security researcher and cloud architect")
                .avatar("https://ui-avatars.com/api/?name=Priya+P&background=059669&color=fff")
                .domains(List.of("Cybersecurity", "Cloud")).skills(List.of("Penetration Testing", "Network Security", "Kubernetes")).build());

        User u4 = userRepository.save(User.builder().username("ramya_s").name("Ramya S")
                .email("ramya.s2024cse@sece.ac.in").password(pwd)
                .bio("Hardware enthusiast building IoT solutions")
                .avatar("https://ui-avatars.com/api/?name=Ramya+S&background=DC2626&color=fff")
                .domains(List.of("ES&IoT", "VLSI")).skills(List.of("Arduino", "Raspberry Pi", "Verilog", "FPGA")).build());

        User u5 = userRepository.save(User.builder().username("monikha_k").name("Monikha K")
                .email("monikha.k2024cse@sece.ac.in").password(pwd)
                .bio("Full-stack developer with a passion for data")
                .avatar("https://ui-avatars.com/api/?name=Monikha+K&background=EA580C&color=fff")
                .domains(List.of("Fullstack", "Data Science")).skills(List.of("JavaScript", "Python", "MongoDB", "Data Visualization")).build());

        postRepository.save(Post.builder().user(u2).domain("GenAI").type(Post.PostType.LOOKING_FOR_TEAMMATE).lookingForTeammates(true)
                .content("Excited to announce our upcoming AI/ML Hackathon! Looking for teammates interested in NLP and computer vision. Let's build something amazing together! 🚀").build());
        postRepository.save(Post.builder().user(u1).domain("Cloud").type(Post.PostType.NORMAL)
                .content("Just deployed my first microservices architecture on AWS! The journey from monolith to microservices taught me so much about scalability and cloud design patterns.").build());
        postRepository.save(Post.builder().user(u3).domain("Cybersecurity").type(Post.PostType.NORMAL)
                .content("Organizing a workshop on Ethical Hacking and Penetration Testing next week. Topics include OWASP Top 10, network scanning, and vulnerability assessment. Open to all! 🔐").build());
        postRepository.save(Post.builder().user(u4).domain("ES&IoT").type(Post.PostType.LOOKING_FOR_TEAMMATE).lookingForTeammates(true)
                .content("Working on a smart home automation project using ESP32 and MQTT. Need teammates with experience in embedded systems and mobile app development. Let's connect! 🏠").build());
        postRepository.save(Post.builder().user(u5).domain("Data Science").type(Post.PostType.NORMAL)
                .content("Presenting our research paper on 'Real-time Data Analytics using Apache Kafka and Spark' at the upcoming tech conference. Grateful for this opportunity! 📊").build());

        connectionRepository.save(Connection.builder().sender(u1).receiver(u2).status(Connection.Status.ACCEPTED).build());
        connectionRepository.save(Connection.builder().sender(u1).receiver(u3).status(Connection.Status.ACCEPTED).build());
        connectionRepository.save(Connection.builder().sender(u1).receiver(u5).status(Connection.Status.ACCEPTED).build());
        connectionRepository.save(Connection.builder().sender(u2).receiver(u5).status(Connection.Status.ACCEPTED).build());
        connectionRepository.save(Connection.builder().sender(u4).receiver(u5).status(Connection.Status.ACCEPTED).build());

        messageRepository.save(Message.builder().sender(u2).receiver(u1).text("Hey! Saw your cloud project. Impressive work!").build());
        messageRepository.save(Message.builder().sender(u1).receiver(u2).text("Thanks! Your AI hackathon sounds exciting.").build());
        messageRepository.save(Message.builder().sender(u2).receiver(u1).text("Would love to collaborate on a project sometime!").build());

        System.out.println("✅ Database seeded successfully!");
    }
}
