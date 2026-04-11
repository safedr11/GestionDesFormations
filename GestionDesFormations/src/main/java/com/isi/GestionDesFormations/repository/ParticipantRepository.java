package com.isi.GestionDesFormations.repository;

import com.isi.GestionDesFormations.model.Participant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ParticipantRepository  extends JpaRepository<Participant,Long> {
}
