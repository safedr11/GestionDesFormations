package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;

@Entity
public class domaine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idDomaine;
    private String libelle;
}
