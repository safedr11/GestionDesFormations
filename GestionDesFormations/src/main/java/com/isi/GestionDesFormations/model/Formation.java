package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Formation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    private int annee;
    private int duree;
    private double budget;
    
    @Temporal(TemporalType.DATE)
    private Date dateDebut;
    
    @Temporal(TemporalType.DATE)
    private Date dateFin;
    
    private int nbPlaces;

    @Transient
    private long inscriptionsCount;

    @Enumerated(EnumType.STRING)
    private Etat statut;
    @ManyToOne
    @JoinColumn(name="domaine_id")
    private Domaine domaine;
    @ManyToOne
    @JoinColumn(name="formateur_id")
    private Formateur formateur;
}
