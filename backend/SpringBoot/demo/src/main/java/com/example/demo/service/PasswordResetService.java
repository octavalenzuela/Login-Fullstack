package com.example.demo.service;

import com.example.demo.model.PasswordResetToken;
import com.example.demo.model.User;
import com.example.demo.repository.PasswordResetTokenRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class PasswordResetService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private EmailService emailService;

    public String createPasswordResetToken(String email) {
        Optional<User> optionalUser = userRepository.findByEmail(email);
        if (optionalUser.isEmpty()) {
            return "No existe ningún usuario con ese correo.";
        }

        User user = optionalUser.get();

        Optional<PasswordResetToken> existingToken = tokenRepository.findByUser(user);
        existingToken.ifPresent(tokenRepository::delete);

        String token = UUID.randomUUID().toString();
        LocalDateTime expiryDate = LocalDateTime.now().plusMinutes(10);

        PasswordResetToken passwordResetToken = new PasswordResetToken(token, user, expiryDate);
        tokenRepository.save(passwordResetToken);

        String resetLink = "http://localhost:5173/reset-password?token=" + token;

        String subject = "Recuperación de contraseña";
        String body = "Hola " + user.getName() + ",\n\n"
                + "Recibimos una solicitud para restablecer tu contraseña.\n"
                + "Usá el siguiente enlace para crear una nueva contraseña (válido por 10 minutos):\n\n"
                + resetLink + "\n\n"
                + "Si no hiciste esta solicitud, ignorá este mensaje.";

        emailService.sendEmail(email, subject, body);

        return "Correo de recuperación enviado correctamente a " + email;
    }
}
