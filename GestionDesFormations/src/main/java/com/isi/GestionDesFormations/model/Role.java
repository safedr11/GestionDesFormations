package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

@Entity
@Table (name= "Role")
public class Role{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idRole;
    @Column(nullable = false, unique = true)
    private String nomRole;
}