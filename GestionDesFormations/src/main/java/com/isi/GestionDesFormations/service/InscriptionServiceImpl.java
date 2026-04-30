package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Inscription;
import com.isi.GestionDesFormations.repository.InscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InscriptionServiceImpl implements InscriptionService {
    @Autowired
    private InscriptionRepository repository;
    
    @Autowired
    private com.isi.GestionDesFormations.repository.FormationRepository formationRepository;

    @Override
    public Inscription addInscription(Inscription entity) {
        if (entity.getParticipant() != null && entity.getFormation() != null) {
            // 1. Vérifier si déjà inscrit
            if (repository.existsByParticipantIdAndFormationId(entity.getParticipant().getId(), entity.getFormation().getId())) {
                throw new RuntimeException("Ce participant est déjà inscrit à cette formation.");
            }
            
            // 2. Vérifier la capacité (nbPlaces)
            com.isi.GestionDesFormations.model.Formation formation = formationRepository.findById(entity.getFormation().getId())
                .orElseThrow(() -> new RuntimeException("Formation non trouvée"));
            
            long currentInscriptions = repository.countByFormationId(formation.getId());
            if (formation.getNbPlaces() > 0 && currentInscriptions >= formation.getNbPlaces()) {
                throw new RuntimeException("La capacité maximale de cette formation est atteinte (" + formation.getNbPlaces() + " places).");
            }
        }
        return repository.save(entity);
    }

    @Override
    public Inscription consultInscription(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Inscription updateInscription(Inscription entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteInscription(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Inscription> getAllInscriptions() {
        return repository.findAll();
    }
}
