package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
@Entity
public class Profil {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    @Column(unique = true, nullable = false)
    private String libelle;
}
