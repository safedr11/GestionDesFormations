package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table (name="Structure")
public class Structure {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idStructure;
    @Column(nullable=false,unique = true)
    private String libelle;
}
