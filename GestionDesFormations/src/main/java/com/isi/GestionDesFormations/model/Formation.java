package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import org.hibernate.annotations.Fetch;

@Entity
@Table (name = "Formation")
public class Formation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(nullable = false)
    private String titre;
    @Column(nullable = false)
    private int annee;
    @Column(nullable = false)
    private int duree;

    @DecimalMin(value="0")
    private double budget;

    @Enumerated(EnumType.STRING)
    private Etat statut;


}