package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Inscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface InscriptionRepository extends JpaRepository<Inscription, Long> {
    List<Inscription> findByParticipantId(Integer participantId);
    List<Inscription> findByFormationId(Long formationId);
    long countByFormationId(Long formationId);
    boolean existsByParticipantIdAndFormationId(Integer participantId, Long formationId);
}
