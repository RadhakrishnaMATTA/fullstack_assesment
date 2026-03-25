package com.busybrains.ecommerce.config;

import com.busybrains.ecommerce.entity.Product;
import com.busybrains.ecommerce.entity.User;
import com.busybrains.ecommerce.repository.ProductRepository;
import com.busybrains.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create predefined admin user
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("password"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            log.info("Created admin user");
        }

        // Create predefined regular user
        if (!userRepository.existsByUsername("user")) {
            User user = new User();
            user.setUsername("user");
            user.setEmail("user@example.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRole(User.Role.USER);
            userRepository.save(user);
            log.info("Created regular user");
        }

        // Create sample products
        if (productRepository.count() == 0) {
            productRepository.save(new Product(null, "Laptop Pro 15",
                    "High-performance laptop for professionals", new BigDecimal("1299.99")));
            productRepository.save(new Product(null, "Wireless Headphones",
                    "Noise-cancelling over-ear headphones", new BigDecimal("249.99")));
            productRepository.save(new Product(null, "Mechanical Keyboard",
                    "RGB backlit mechanical keyboard", new BigDecimal("129.99")));
            productRepository.save(new Product(null, "USB-C Hub",
                    "7-in-1 USB-C hub with HDMI and USB 3.0", new BigDecimal("49.99")));
            productRepository.save(new Product(null, "Monitor 27\"",
                    "4K IPS display with 144Hz refresh rate", new BigDecimal("599.99")));
            productRepository.save(new Product(null, "Webcam HD",
                    "1080p full HD webcam with built-in microphone", new BigDecimal("79.99")));
            log.info("Created sample products");
        }
    }
}
