package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;

@Entity
@Table (name="Structure")
public class Structure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idStructure;
    @Column(nullable=false,unique = true)
    private String libelle;
}
