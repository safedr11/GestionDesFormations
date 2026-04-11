package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
@Entity
@Table (name= "Utilisateur")
public class Utilisateur{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idUtilisateur;

    private String keycloakId;
    private String login;
    private String password;

    @ManyToOne
    @JoinColumn(name="role_id")
    private Role role;


}