package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Formation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String titre;
    private int annee;
    private int duree;
    private double budget;
    @Enumerated(EnumType.STRING)
    private Etat statut;
    @ManyToOne
    @JoinColumn(name="domaine_id")
    private Domaine domaine;
    @ManyToOne
    @JoinColumn(name="formateur_id")
    private Formateur formateur;
}