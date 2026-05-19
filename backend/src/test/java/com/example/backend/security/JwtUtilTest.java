package com.example.backend.security;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
public class JwtUtilTest {

    @InjectMocks
    private JwtUtil jwtUtil;

    @Test
    public void testGenerateAndValidateToken() {
        ReflectionTestUtils.setField(jwtUtil, "secret", "ThisIsAVerySecureKeyForJwtTokenGenerationItNeedsToBeAtLeast256BitsLongSoHereItIs");
        ReflectionTestUtils.setField(jwtUtil, "expirationMs", 86400000L);

        UserDetails userDetails = new UserDetailsImpl(1L, "testuser", "password", Collections.emptyList());
        
        String token = jwtUtil.generateToken(userDetails);
        
        assertNotNull(token);
        assertEquals("testuser", jwtUtil.extractUsername(token));
        assertTrue(jwtUtil.validateToken(token, userDetails));
    }
}
