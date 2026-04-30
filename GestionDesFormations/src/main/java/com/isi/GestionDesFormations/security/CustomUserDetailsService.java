package com.isi.GestionDesFormations.security;

import com.isi.GestionDesFormations.model.Utilisateur;
import com.isi.GestionDesFormations.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Utilisateur user = utilisateurRepository.findByLogin(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        return new User(
                user.getLogin(),
                "{noop}" + user.getPassword(), // No password encoding for simple dev
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().getNom().toUpperCase()))
        );
    }
}
