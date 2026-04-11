package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

@Entity
public class Profil {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long idProfil;

    @Column(unique = true, nullable = false)
    private String libelle;
}
