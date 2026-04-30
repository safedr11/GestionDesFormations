package com.isi.GestionDesFormations.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Formation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titre;
    private Integer annee;
    private Integer duree;
    private Double budget;
    
    @Temporal(TemporalType.DATE)
    private Date dateDebut;
    
    @Temporal(TemporalType.DATE)
    private Date dateFin;
    
    private Integer nbPlaces;

    @Transient
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Long inscriptionsCount;

    @Enumerated(EnumType.STRING)
    private Etat statut;
    @ManyToOne
    @JoinColumn(name="domaine_id")
    private Domaine domaine;
    @ManyToOne
    @JoinColumn(name="formateur_id")
    private Formateur formateur;
}
