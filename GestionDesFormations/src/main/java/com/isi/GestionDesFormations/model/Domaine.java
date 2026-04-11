package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Domaine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idDomaine;
    @Column(unique = true, nullable = false)
    private String libelle;
}
