package com.isi.GestionDesFormations.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table (name= "Role")
public class Role{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idRole;
    @Column(nullable = false, unique = true)
    private String nomRole;
}