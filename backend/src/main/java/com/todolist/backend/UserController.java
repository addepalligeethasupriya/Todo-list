
package com.todolist.backend;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // SIGNUP API
    @PostMapping("/api/auth/register")
    public String register(@RequestBody Map<String, String> data) {

        User user = new User();

        user.setName(data.get("name"));
        user.setEmail(data.get("email"));
        user.setPassword(data.get("password"));

        userRepository.save(user);

        return "Registration successful!";
    }

    // LOGIN API
    @PostMapping("/api/auth/login")
    public String login(@RequestBody Map<String, String> data) {

        String email = data.get("email");
        String password = data.get("password");

        User user = userRepository.findByEmail(email);

        if (user != null && user.getPassword().equals(password)) {
            return "Login successful!";
        }

        return "Invalid email or password";
    }
}
