package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

@Entity
@Table(name="Employeur")
public class Employeur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idEmployeur;
    @Column(nullable=false)
    private String nom;
}
