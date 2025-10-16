package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.demo.service.EmailService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity
                    .badRequest()
                    .body(Map.of("message", "El email ya está registrado!"));
        }
        userRepository.save(user);
        return ResponseEntity
                .ok(Map.of("message", "Usuario registrado con éxito!"));
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            User user = userOpt.get();

            return ResponseEntity.ok(Map.of(
                    "id", String.valueOf(user.getId()),
                    "name", user.getName(),
                    "email", user.getEmail(),
                    "message", "Login exitoso!"
            ));
        } else {
            return ResponseEntity
                    .status(401)
                    .body(Map.of("message", "Email o contraseña incorrectos"));
        }
    }

    @PostMapping("/reset-password-request")
    public ResponseEntity<String> resetPasswordRequest(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("No existe un usuario con ese email");
        }

        User user = optionalUser.get();
        String token = UUID.randomUUID().toString();
        LocalDateTime expiration = LocalDateTime.now().plusMinutes(30);

        user.setResetToken(token);
        user.setResetTokenExpiration(expiration);
        userRepository.save(user);

        System.out.println("Token de reset generado: " + token);

        return ResponseEntity.ok("Se envió un correo con instrucciones para resetear la contraseña");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody Map<String, String> request) {
        String token = request.get("token");
        String newPassword = request.get("password");

        Optional<User> optionalUser = userRepository.findByResetToken(token);

        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("Token inválido");
        }

        User user = optionalUser.get();

        if (user.getResetTokenExpiration().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body("Token expirado");
        }

        user.setPassword(newPassword);
        user.setResetToken(null);
        user.setResetTokenExpiration(null);

        userRepository.save(user);

        return ResponseEntity.ok("Contraseña cambiada con éxito");
    }

    @Autowired
    private EmailService emailService;



}
