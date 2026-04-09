package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

@Entity
@Table (name = "Formation")
public class Formation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String titre;
    private int annee;
    private int duree;
    private int budget;

    @ManyToOne
    private domaine idDomaine;


}