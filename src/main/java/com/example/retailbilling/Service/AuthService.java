package com.example.retailbilling.Service;

import com.example.retailbilling.model.AppUser;
import com.example.retailbilling.Repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public AppUser register(AppUser user) {
        return userRepository.save(user);
    }

    public Map<String, Object> login(Map<String, String> cred) {
        Optional<AppUser> userOpt = userRepository.findByEmail(cred.get("email"));
        Map<String, Object> response = new HashMap<>();
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(cred.get("password"))) {
            response.put("ok", true);
            response.put("user", userOpt.get());
        } else {
            response.put("ok", false);
        }
        return response;
    }
}
