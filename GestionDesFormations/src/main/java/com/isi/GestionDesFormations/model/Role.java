package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

@Entity
@Table (name= "Role")
public class Role{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idRole;
    private String nomRole;
}