package com.isi.GestionDesFormations.model;
import jakarta.persistence.*;
import lombok.*;
import java.util.Date;
@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Inscription {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name="participant_id")
    private Participant participant;
    @ManyToOne
    @JoinColumn(name="formation_id")
    private Formation formation;
    @Temporal(TemporalType.DATE)
    private Date dateInscription;
}
